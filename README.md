### Resource Cost Monitoring Platform

**Resource Cost Monitoring Platform** is a production-ready full-stack application that helps organizations track and analyze the cost of resources such as servers, laptops, software subscriptions, and office equipment.

Backend: **FastAPI + SQLAlchemy + PostgreSQL (Supabase)**  
Frontend: **React (Vite) + TailwindCSS + Axios + Recharts**  
Auth: **JWT (Bearer token)**

---

### 1. Project Structure

- **backend/**
  - `app/main.py` – FastAPI application, CORS, routing, error handling.
  - `app/database.py` – SQLAlchemy engine, session, base model.
  - `app/models/` – ORM models for `users`, `resources`, `cost_records`, `alerts`.
  - `app/schemas/` – Pydantic models for request/response payloads.
  - `app/routers/` – Route modules: `auth`, `resources`, `cost_records`, `analytics`, `alerts`.
  - `app/services/` – Business logic for auth, resources, cost tracking, analytics, alerts.
  - `app/utils/` – Security (JWT, password hashing) and pagination helpers.
- **frontend/**
  - Vite React app with TailwindCSS.
  - `src/pages/` – `Login`, `Dashboard`, `Resources`, `Analytics`.
  - `src/components/` – `Navbar`, `ResourceCard`, `CostChart`.
  - `src/api/api.js` – Axios client and API abstractions.
- `supabase_schema.sql` – SQL to create the required PostgreSQL tables and indexes.
- `API_DOCUMENTATION.md` – Endpoint reference with example payloads and responses.

---

### 2. Environment Variables

Create a `.env` file in `backend/` with:

```bash
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DB_NAME
JWT_SECRET_KEY=change-me-in-production
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=60
CORS_ORIGINS=http://localhost:5173
```

For Supabase, you can use the connection string from the Supabase project settings for `DATABASE_URL`.

Create a `.env` file in `frontend/` with:

```bash
VITE_API_URL=http://localhost:8000
```

---

### 3. Backend Setup

From the project root:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Apply the database schema to your Supabase/PostgreSQL instance:

```bash
psql "$DATABASE_URL" -f ../supabase_schema.sql
```

Run the FastAPI server:

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Interactive API docs will be available at:

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

---

### 4. Frontend Setup

From the project root:

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

---

### 5. Core Features

- **User Authentication**
  - Register, login, and profile retrieval via `/auth/*` endpoints.
  - JWT tokens stored in `localStorage` and attached via Axios interceptor.

- **Resource Management**
  - Create, list (paginated), view, and delete resources.
  - Each resource includes: `name`, `type`, `department`, `cost_per_month`, `created_at`, `user_id`.

- **Cost Tracking**
  - Add cost records per resource.
  - View cost records with pagination.

- **Cost Analytics**
  - **Monthly cost trend** via `/analytics/monthly-cost`.
  - **Department spending** via `/analytics/department-spending`.
  - **Top expensive resources** via `/analytics/top-expensive-resources`.

- **Cost Alerts**
  - When a resource’s monthly cost increases by more than 20% vs. the previous month, an alert is created.
  - Alerts are exposed via `/alerts` and surfaced on the dashboard.

---

### 6. Production Considerations

- Use a strong `JWT_SECRET_KEY` and store secrets in a secure vault (not in source control).
- Configure CORS to only allow your production frontend domain.
- Behind a reverse proxy (e.g., Nginx), run Uvicorn or Gunicorn with multiple workers.
- Use a managed PostgreSQL/Supabase instance with proper backups and monitoring.
- Enable HTTPS and configure environment-specific `.env` files for staging/production.

---

### 7. Testing the Flow Quickly

1. Start backend and frontend as described.
2. Open `http://localhost:5173`.
3. Register a new account, then log in.
4. Add a few resources (servers, laptops, software).
5. Use the API docs (`/docs`) or implement a small UI extension to create `cost-record` entries across several months.
6. Observe:
   - Monthly cost trend chart on the Dashboard and Analytics pages.
   - Department spending and top expensive resources on the Analytics page.
   - Alerts generated when a cost spike (>20% month-over-month) occurs.

