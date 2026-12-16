# MIS SaaS — Excel to Dashboard

Automated MIS reporting tool for Indian SMEs.
Upload Excel/CSV → Get instant dashboards and insights.

## The Problem

Indian SME finance teams waste 3–5 days/month on manual Excel reporting.

## The Solution

Upload your sales/operations Excel file → Auto-cleaned data →
Instant charts and summary reports. No technical knowledge needed.

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** FastAPI (Python)
- **Database:** PostgreSQL (Supabase)
- **Deployment:** Vercel (frontend) + Railway (backend)

## Local Setup

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env         # Fill in your values
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Project Structure

```text
mis-saas/
├── backend/
│   ├── app/
│   │   ├── routes/      # upload and reports endpoints
│   │   ├── services/    # Excel/CSV file parser
│   │   ├── models/      # user and upload models
│   │   └── main.py      # FastAPI entry point
│   └── tests/
├── frontend/            # React + Vite + Tailwind app
└── docker-compose.yml
```

## Status

Early full-stack prototype. Development continued in [MIS_SAASV01](https://github.com/satyendraprajapati/MIS_SAASV01).
