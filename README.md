# SAREN TECH — Official Website

**Tagline:** BUILD. CREATE. GROW.

Official website for **SAREN TECH**, built with React (Vite + Tailwind CSS) and Django REST Framework + MySQL.

## Project Structure

```text
saren-tech-website/
├── frontend/          # React.js (Vite), Tailwind CSS, React Router, Axios
├── backend/           # Python, Django, Django REST Framework, MySQL
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 20+
- Python 3.11+
- MySQL 8+

## Backend Setup (`backend/`)

1. Create and activate the virtual environment:
   ```powershell
   cd backend
   .\.venv\Scripts\Activate.ps1
   ```
2. Configure environment variables in `backend/.env` (see `backend/.env.example`) with your MySQL credentials.
3. Run migrations and start the server:
   ```powershell
   python manage.py migrate
   python manage.py createsuperuser
   python manage.py runserver
   ```

## Frontend Setup (`frontend/`)

1. Install dependencies (if not already installed):
   ```powershell
   cd frontend
   npm install
   ```
2. Configure `frontend/.env` (see `frontend/.env.example`).
3. Start the development server:
   ```powershell
   npm run dev
   ```
