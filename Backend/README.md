# 🧠 Employee Feedback Sentiment Analyser

An end-to-end NLP pipeline that analyses employee feedback at scale, detects sentiment, sarcasm, and concerns, and classifies every employee into **Happy**, **Neutral**, or **Unhappy** using a happiness index.

---

## 📌 What it does

- Reads employee feedback from a CSV file
- Sends feedback in batches to **Mistral AI** via LangChain
- Semantically analyses each response to extract:
  - Sentiment score (1–10)
  - Positive statements
  - Negative statements
  - Sarcastic statements
  - Concerns with category and severity
- Computes a **Happiness Index** per employee
- Classifies employees into `Happy`, `Neutral`, or `Unhappy`
- Outputs a structured JSON report and CSV for HR review

---

## 🗂️ Project Structure

```
├── analysisLLM.py              # Main pipeline script
├── test.csv                    # Input feedback CSV
├── employee_report_test.json   # Final grouped output
                                  (happy / unhappy)
├── sentiment_results.csv       # Flat scored results for
                                  all employees
├── .env                        # API keys(not committed)
├── requirements.txt            # Python dependencies
└── README.md
```

## 📤 Output Format

### `employee_report_test.json`

```json
{
  "happy": {
    "EMP001": {
      "happiness_index": 8.2,
      "positive": ["Great work culture", "Supportive manager"]
    }
  },
  "unhappy": {
    "EMP078": {
      "happiness_index": 2.4,
      "concerns": [
        {
          "statement": "No salary hike in 2 years",
          "category": "compensation_&_benefits",
          "severity": "high"
        }
      ]
    }
  }
}
```

### `sentiment_results.csv`

Flat CSV with all employees and their scores — useful for dashboards and filtering.

---

## 🧩 Concern Categories

Every negative or sarcastic statement is tagged with one of 15 categories:

| Category                 | Category                 |
| ------------------------ | ------------------------ |
| compensation\_&_benefits | workload\_&_productivity |
| management               | career_growth            |
| team\_&_collaboration    | work_life_balance        |
| company_culture          | technology\_&_tools      |
| projects\_&_delivery     | hr\_&_policies           |
| performance              | facilities               |
| job_security             | customer\_&_client       |
| misc                     |                          |

---

## 📊 Happiness Index Formula

- `sentiment_score` — LLM score from 1–10 based on feedback text
- `satisfaction_score` — Employee form score (1–5), normalised to 1–10
- If the two scores conflict by more than 4 points, text is trusted over form score

| Score Range | Label   |
| ----------- | ------- |
| ≥ 6         | Happy   |
| 4 – 6       | Neutral |
| ≤ 4         | Unhappy |

---

## ⚙️ Setup

### 1. Clone the repo

```bash
git clone https://github.com/your-username/employee-sentiment-analyser.git
cd employee-sentiment-analyser
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Add your API key

Create a `.env` file in the root:

```
MISTRAL_API_KEY=your_mistral_api_key_here
```

Get your key from [console.mistral.ai](https://console.mistral.ai)

### 4. Add your feedback CSV

Place your file in the root directory and update the filename in `main.py`:

```python
df = pd.read_csv("your_file.csv")
```

### 5. Run

```bash
python main.py
```

---

## 📦 Requirements

```
langchain-mistralai
langchain-core
pandas
python-dotenv
tqdm
```

Install all with:

```bash
pip install langchain-mistralai langchain-core pandas python-dotenv tqdm
```

---

Compare the `label` column in output against `expected_label` in the test CSV.

## 🚀 Scaling to 12,000+ Employees

The pipeline batches records in groups of 10 by default. To scale:

- Increase `BATCH_SIZE` carefully based on average feedback length
- Add Celery + Redis for parallel async processing
- Use a PostgreSQL database instead of flat JSON for storage
- Switch to the Mistral Batch API for 50% cost reduction

---

## 🛠️ Built With

- [Mistral AI](https://mistral.ai/) — LLM for semantic analysis
- [LangChain](https://langchain.com/) — Prompt chaining and output parsing
- [Pandas](https://pandas.pydata.org/) — Data processing
- [Python Dotenv](https://pypi.org/project/python-dotenv/) — Environment management

---

## 📄 License

MIT License — free to use and modify.
