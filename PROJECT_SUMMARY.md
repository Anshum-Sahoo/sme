# CredFlow — project overview

CredFlow is a portfolio prototype for consent-led SME trade-finance underwriting. A bank user creates an application and consent request; an SME user reviews it; after approval, the bank can fetch synthetic financial records and run a deterministic assessment.

## Current implementation

- **Frontend:** Next.js 14 and TypeScript. `/bank` contains the application queue and facility review; `/sme` contains the consent portal.
- **Backend:** FastAPI serves the shared application and consent state, Mock Account Aggregator data, and risk results.
- **Data:** Three fictional SME profiles with bank transactions and GST records.
- **Risk engine:** Deterministic 0–100 score, five weighted metrics, explanations, flags, and a preliminary credit-limit estimate.
- **Storage:** Python dictionaries in one backend process. State is lost when that process restarts.

## Run locally

Start the backend from `backend/`:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

In another terminal, start the frontend from `frontend/`:

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`, create an application in the bank workspace, then use its consent ID in the SME portal. Approve the request, return to the bank application, and run the assessment.

## Checks in the repository

- `backend/test_api.py` exercises the API flow against a running backend.
- `backend/test_profiles.py` contains profile and scoring checks and is run with pytest from `backend/`.
- `frontend/package.json` provides `npm run build` for the Next.js production build.

## Demo limits

All financial records are synthetic. The account aggregator is mocked, backend state is temporary, and scores are illustrative outputs rather than lending decisions. Authentication, persistent storage, and production consent controls are outside this prototype's scope.
