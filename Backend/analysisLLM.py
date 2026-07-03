import re
import pandas as pd
import json
from dotenv import load_dotenv
load_dotenv()

from langchain_mistralai import ChatMistralAI
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnableLambda

BATCH_SIZE = 10
all_results = []
CONCERNS_CATEGORIES = [
    "compensation_&_benefits", "workload_&_productivity", "management", "career_growth", "team_&_collaboration", "work_life_balance", "company_culture", "technology_&_tools", "projects_&_delivery", "hr_&_policies", "performance", "facilities", "job_security", "customer_&_client", "misc"
]

def chunk_records(records, size):
    for i in range(0, len(records), size):
        yield records[i:i+size]

df = pd.read_csv("test.csv")

employee_data = df.rename(
    columns={
        "any_suggestions": "feedback",
        "how_satisfied_are_you": "satisfaction_score"
    }
)

def compute_happiness_index(emp):
    sentiment = emp.get("sentiment_score", 5)
    satisfaction = emp.get("satisfaction_score", 5)
    sarcasm_penalty = len(emp.get("sarcastic", [])) * 0.5
    negative_penalty = len(emp.get("negative", [])) * 0.3
    
    raw = (sentiment * 0.6) + (satisfaction * 0.4) - sarcasm_penalty - negative_penalty
    normalized = max(0, min(10, raw))  # clamp to 0–10
    
    if normalized >= 6:
        label = "Happy"
    elif normalized <= 4:
        label = "Unhappy"
    else:
        label = "Neutral"
    
    return {**emp, "happiness_index": round(normalized, 2), "label": label}

records = employee_data.to_dict(orient="records")

llm = ChatMistralAI(model="mistral-small-latest", temperature=0)

structured_prompt = PromptTemplate(
    input_variables=["employee_data"],
    partial_variables={
        "format_instructions": """
        Return ONLY valid JSON.
        {
        "employees": [
            {
            "emp_id": "<employee_id>",
            "satisfaction_score": <integer>,
            "sentiment_score": <integer>,
            "positive": [],
            "negative": [],
            "sarcastic": [],
            "concerns": [
                {{
                    "statement": "<original statement>",
                    "category": "<one of the allowed categories>",
                    "severity": "low" | "medium" | "high"
                }}
            ]
            }
        ]
        }
        Concern category rules:
        - ONLY add to concerns if the statement is genuinely negative, a complaint, 
        expresses dissatisfaction, or is sarcastic with negative intent.
        - DO NOT add to concerns if the statement is:
            - Positive or neutral
            - Empty, vague, or meaningless ("Nothing", "Ok", "Fine", "N/A")
            - A compliment or praise
            - A neutral observation with no dissatisfaction
        - Assign EXACTLY ONE category from this list: {CONCERNS_CATEGORIES}
        - Severity guide:
            - high   = burnout, harassment, threat to leave, serious salary issue
            - medium = recurring frustration, workload stress, lack of recognition
            - low    = minor inconvenience, general suggestion
        - If the statement is negative but doesn't fit any category, use "misc"
        - If there are NO concerns, return concerns as an empty list []

        Examples of what SHOULD be a concern:
        "My manager never listens to me" → YES, category: management, severity: high
        "Salary has not increased in 2 years" → YES, category: compensation_&_benefits, severity: high
        "Love working 15 hours a day" (sarcastic) → YES, category: workload_&_productivity, severity: high

        Examples of what should NOT be a concern:
        "I love my team" → NO, this is positive
        "Nothing" → NO, meaningless
        "The office is nice" → NO, this is neutral/positive
        "All good" → NO, no dissatisfaction expressed
        
        Sentiment score rules:
        - Must be an integer from 1 to 10.
        - 10 = Extremely positive, 8-9 = Clearly positive, 6-7 = Slightly positive
        - 5 = Neutral, 3-4 = Negative, 1-2 = Extremely negative
        - Base ONLY on feedback text, ignore satisfaction_score.
        - Return valid JSON only.
        """
    },
    template="""
        You are an expert HR feedback analyst.
        Your task is to understand the employee's feedback semantically, not just split it by punctuation.
        Instructions:
        1. Read the entire feedback carefully before classifying anything.
        2. Understand the intent and meaning behind every statement.
        3. If a sentence contains multiple independent opinions, split it into separate statements.

        Example:
        "I love my teammates but my manager never appreciates my work."
        becomes
        - I love my teammates.
        - My manager never appreciates my work.

        4. Classify every extracted statement into EXACTLY ONE of: positive, negative, sarcastic.
        Positive
        - Appreciation
        - Satisfaction
        - Praise
        - Motivation
        - Growth
        - Good work culture
        - Positive experiences
        Negative
        - Complaints
        - Stress
        - Burnout
        - Poor management
        - Salary concerns
        - Workload
        - Lack of recognition
        - Career issues
        - Any dissatisfaction
        Sarcasm
        - Statements whose literal meaning is positive but intended meaning is negative.
        - Irony or mocking statements.
        - Passive-aggressive comments.
        - Example:
        - "Oh great, another weekend ruined by production issues."
        - "Fantastic management as always."
        - "Love working 15 hours every day."
        5. Every negative/sarcastic statement must ALSO appear in concerns with a category and severity.
        6. Preserve the employee's original wording as much as possible.
        7. Do not invent information.z

        Allowed concern categories:
        {concern_categories}

        Employee data:
        {employee_data}
        {format_instructions}
    """.replace("{concern_categories}", str(CONCERNS_CATEGORIES))
)

def clean_and_parse(text):
    """Strip markdown fences Mistral sometimes adds, then parse."""
    if hasattr(text, "content"):
        text = text.content
    text = re.sub(r"```json\s*|\s*```", "", text).strip()
    return text

structured_chain = structured_prompt | llm | RunnableLambda(clean_and_parse)

for batch in chunk_records(records, BATCH_SIZE):
    batch_json = json.dumps(batch, indent=2)
    result = structured_chain.invoke({"employee_data": batch_json})
    parsed = json.loads(result)
    all_results.extend(parsed["employees"])

scored = [compute_happiness_index(e) for e in all_results]

final_output = {"happy": {}, "unhappy": {}}

for emp in scored:
    emp_id = emp.get("emp_id", "unknown")
    label = emp.get("label", "")

    if label == "Happy":
        final_output["happy"][emp_id] = {
            "happiness_index": emp.get("happiness_index"),
            "positive": emp.get("positive", [])
        }
    elif label == "Unhappy":
        final_output["unhappy"][emp_id] = {
            "happiness_index": emp.get("happiness_index"),
            "concerns": emp.get("concerns", []),
        }

with open("employee_report_test.json", "w") as f:
    json.dump(final_output, f, indent=2)

print(json.dumps(final_output, indent=2))

final_df = pd.DataFrame(scored)        
final_df.to_csv("sentiment_results.csv", index=False)

with open("raw_results_test.json", "w") as f:
    json.dump(scored, f, indent=2)

with open("employee_report_test.json", "w") as f:
    json.dump(final_output, f, indent=2)

print(f"Done. {len(scored)} employees processed.")
print(final_df[["emp_id", "sentiment_score", "happiness_index", "label"]].head(10))