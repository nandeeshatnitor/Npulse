// ---------------------------------------------------------------------------
// Mock data layer for the Npulse HR admin dashboard.
//
// IMPORTANT FOR LATER: every function here returns data shaped exactly like
// what the real backend API should return. When the Postgres + Mistral
// pipeline is ready, replace the body of each function with a real fetch()
// call to your API — the component code that consumes these functions does
// not need to change, only this file does.
// ---------------------------------------------------------------------------

// Threshold below which we don't show sentiment as a confident fact.
// Mirrors the "don't hallucinate a confident label" rule from the spec.
export const CONFIDENCE_THRESHOLD = 0.6;

// GET /api/dashboard/summary
export function getDashboardSummary() {
    return {
        totalEmployees: 12000,
        responsesThisMonth: 3842,
        concernsRaised: 7,
        concernsResolved: 4,
        happyPct: 68,
        unhappyPct: 14,
        unhappyTrendPts: 5, // +5 means it rose 5 points vs last month
        month: "June 2026",
    };
}

// GET /api/questions
export function getSurveyQuestions() {
    return [
        { id: "q1", text: "How satisfied are you with your current workload?" },
        { id: "q2", text: "Do you feel supported by your manager?" },
        { id: "q3", text: "How would you rate work-life balance this month?" },
        { id: "q4", text: "Do you have the resources you need to do your job well?" },
        { id: "q5", text: "How connected do you feel to your team?" },
        { id: "q6", text: "Do you feel recognized for your contributions?" },
        { id: "q7", text: "How confident are you in leadership's direction?" },
        { id: "q8", text: "Is there anything on your mind you'd like to share?" },
    ];
}

// GET /api/concerns?status=flagged
export function getFlaggedConcerns() {
    return [
        {
            id: "c1",
            employeeRef: "#4471",
            question: "Workload satisfaction",
            sentiment: "unhappy",
            confidence: 0.92,
            submittedAgo: "3 days ago",
            status: "new",
        },
        {
            id: "c2",
            employeeRef: "#1029",
            question: "Manager support",
            sentiment: "unhappy",
            confidence: 0.87,
            submittedAgo: "5 days ago",
            status: "new",
        },
        {
            id: "c3",
            employeeRef: "#7790",
            question: "Anything on your mind?",
            sentiment: "unhappy",
            confidence: 0.55,
            submittedAgo: "6 days ago",
            status: "needs_review", // below confidence threshold
        },
    ];
}

// GET /api/reports/latest
export function getLatestReport() {
    return {
        month: "June 2026",
        happyPct: 68,
        unhappyPct: 14,
        flagged: 7,
        resolved: 4,
        generatedAt: "2026-06-29",
    };
}