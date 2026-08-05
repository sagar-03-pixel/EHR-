 HEAD
# EHR-

 Work in Progress

This project is currently under active development. Features are incomplete, and the codebase may change significantly.

# AI-Powered Electronic Health Record (EHR) System

A complete, production-ready **AI-Powered Electronic Health Record (EHR) System** built using **Python Flask (MVC + Blueprints)**, **SQLAlchemy ORM**, **Flask-Login**, **Flask-WTF CSRF Protection**, **Bootstrap 5**, **Chart.js**, and **Scikit-Learn (RandomForestClassifier)**.


## 🌟 Key Features

1. **Role-Based Access Control (RBAC)**:
   - **Admin Portal**: Manage doctor accounts & approvals, system settings, database backup export (`.db` dump download), system-wide patient monitoring.
   - **Doctor Portal**: Personal clinical workspace, assigned patient listing, quick medical visit recording, AI disease risk prediction engine.

2. **Patient Records Management (CRUD)**:
   - Complete registration with auto-generated patient codes (`PAT-XXXX`).
   - Server-side validation & live search (by name, patient code, phone, or email).
   - Automated BMI calculation from height & weight.
   - Detailed patient profile timeline with visit logs and AI prediction audit history.

3. **Medical Visit Records**:
   - Comprehensive encounter logging: Visit Date, Vital Signs (Blood Pressure, Blood Sugar, Temperature, Heart Rate), Symptoms, Diagnosis, Medications/Prescriptions, Treatment Plan, and Doctor Notes.

4. **AI Disease Risk Assessment Engine**:
   - Machine learning pipeline using **Scikit-Learn RandomForestClassifier** trained on 8 physiological health parameters (Glucose, BP, BMI, Insulin, Age, Skin Thickness, Diabetes Pedigree, Pregnancies).
   - Outputs disease risk classification (**Low / Medium / High**), probability confidence score (0-100%), and tailored clinical recommendation protocols.
   - Automatic logging of every AI run in the `Predictions` database table for auditability.

5. **Analytics & Clinical Insights**:
   - Dynamic **Chart.js** dashboard backed by JSON REST APIs.
   - Real-time visualizations: Disease Risk Distribution, Patient Gender Breakdown, Age Demographics, and Doctor Workload/Activity.


## 🏗 System Architecture & Technology Stack

ehr_system/
├── app.py                      # Application factory & CLI commands (seed-db, init-db)
├── config.py                   # Dev, Prod, Testing environment configurations
├── extensions.py               # SQLAlchemy, LoginManager, CSRFProtect instances
├── requirements.txt            # Python dependencies
├── PLAN.md                     # Master checklist tracking modules 1-10
├── models/                     # SQLAlchemy ORM Data Models
│   ├── user.py                 # User (Admin/Doctor) with Werkzeug password hashing
│   ├── patient.py              # Patient profile & BMI property
│   ├── medical_record.py       # Clinical visit encounter records
│   └── prediction.py           # AI prediction log table
├── routes/                     # Flask Blueprints
│   ├── auth.py                 # Login, Doctor Registration, Logout
│   ├── admin.py                # Admin management, approval & DB backups
│   ├── doctor.py               # Doctor dashboard & metrics
│   ├── patient.py              # Patient CRUD, search & pagination
│   ├── medical_record.py       # Medical record creation & timeline
│   ├── ai.py                   # AI risk form, inference, history log
│   └── analytics.py            # Analytics dashboard & JSON endpoints
├── ai/                         # Machine Learning Pipeline
│   ├── preprocessing.py        # Vector cleaning & feature scaling
│   ├── train_model.py          # Synthetic dataset generator & RandomForest trainer
│   └── predict.py              # Real-time inference & clinical recommendations
├── services/
│   ├── auth_service.py         # Role decorators (@admin_required, @doctor_required)
│   └── seed_service.py         # Initial database seeder
├── templates/                  # Jinja2 HTML5 Bootstrap 5 templates
├── static/                     # CSS stylesheets & JS scripts
├── database/                   # SQLite ehr.db & exported schema.sql
├── datasets/                   # Training dataset (diabetes.csv)
└── trained_models/             # Joblib model artifacts (model.pkl, scaler.pkl)




## 🚀 Quick Start & Setup Guide

### 1. Clone & Prepare Virtual Environment
bash
git clone <repository_url>
cd project

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows PowerShell)
.\venv\Scripts\Activate.ps1

# Activate virtual environment (Linux/macOS)
source venv/bin/activate


### 2. Install Dependencies
bash
pip install -r requirements.txt


### 3. Train AI Model & Seed Database
bash
# Train ML model (generates trained_models/model.pkl)
python ai/train_model.py

# Initialize & Seed Database
flask seed-db


### 4. Run Application
bash
python app.py
# or
flask run

Access the application at **`http://127.0.0.1:5000`** in your browser.



## 🔑 Default Seed Credentials

| Role | Email | Password | Privileges |
| :--- | :--- | :--- | :--- |
| **System Admin** | `admin@ehr.com` | `Admin@123` | Doctor approvals, system stats, DB backup export |
| **Doctor** | `dr.smith@ehr.com` | `Doctor@123` | Patient CRUD, medical records, AI predictions |
| **Doctor** | `dr.johnson@ehr.com` | `Doctor@123` | Patient CRUD, medical records, AI predictions |



## 🛡 Security Checklist Verification

- [x] **Password Hashing**: Werkzeug `generate_password_hash` (PBKDF2/SHA256), no plain text passwords stored or logged.
- [x] **CSRF Protection**: Universal Flask-WTF CSRF tokens on all form submissions.
- [x] **ORM Security**: All database interactions use SQLAlchemy ORM parameterization (prevents SQL injection).
- [x] **Server-side RBAC**: Endpoints protected by `@login_required`, `@admin_required`, and `@doctor_required`.
- [x] **Input Validation**: Client & server validation on form parameters with WTForms validators.



## 🧪 Running Automated Tests

Run the test suite with `pytest`:
bash
pytest




## 🔮 Future Improvements Roadmap

1. **MySQL / PostgreSQL Migration**: Switch `SQLALCHEMY_DATABASE_URI` in `config.py` for multi-tenant production.
2. **Dockerization**: Add `Dockerfile` and `docker-compose.yml` for zero-setup containerized deployment.
3. **Multi-Disease AI Models**: Train additional classifiers for Heart Disease Risk, Kidney Disease, and Hypertension.
4. **PDF Report Export**: Export patient medical history and AI prediction cards as formatted PDF medical reports.
5. **REST API & JWT**: Expose token-authenticated REST API for mobile app integration.
 2983000 (Initial working version of EHR system)


   # Aetheria EHR Frontend

## 📌 Project Status

**Current Status:** 🚧 **Under Development**

The **Aetheria EHR Frontend** is a modern React-based Electronic Health Record (EHR) interface currently under active development. The frontend is being integrated with the existing Flask backend to provide a responsive, user-friendly healthcare management system.

---

# Project Overview

This frontend is designed to provide different interfaces for:

* System Administrator
* Doctors
* Healthcare Staff

The application communicates with a Flask REST API and will eventually replace the server-rendered templates.

---

# Tech Stack

* React 18
* TypeScript
* Vite
* React Router
* Tailwind CSS
* Framer Motion
* Chart.js
* Lucide Icons
* Flask REST API (Backend)

---

# Current Features

## Authentication

* Login Page
* Signup UI
* API-based authentication
* Session-based login
* Role received from backend

---

## Dashboard

Currently implemented:

* KPI Cards
* Patient Visit Trend Chart
* Department Distribution Chart
* Recent Patients Table (Mock Data)
* Upcoming Appointments (Mock Data)

Backend Integration:

* Total Patients ✅
* Total Doctors ✅
* Total Medical Records ✅
* Total AI Predictions ✅

Remaining:

* Dynamic Charts
* Dynamic Tables
* Live Appointments

---

## Patients Module

UI Completed

Remaining:

* Backend integration
* CRUD operations
* Search
* Pagination

---

## Medical Records

UI Completed

Remaining:

* Fetch records from Flask
* Add/Edit/Delete records

---

## AI Prediction

UI Completed

Remaining:

* Connect prediction API
* Display prediction history

---

## Analytics

UI Completed

Remaining:

* Real analytics
* Database statistics
* Interactive charts

---

## Settings

UI Completed

Remaining:

* Update profile
* Change password
* Theme persistence

---

# Backend Integration Status

| Feature             | Status      |
| ------------------- | ----------- |
| Login API           | ✅ Connected |
| Dashboard API       | ✅ Connected |
| Patient API         | ⏳ Pending   |
| Medical Records API | ⏳ Pending   |
| Analytics API       | ⏳ Pending   |
| Prediction API      | ⏳ Pending   |
| Settings API        | ⏳ Pending   |

---

# Current Development Progress

| Module              | Progress |
| ------------------- | -------- |
| UI Design           | 95%      |
| React Routing       | 100%     |
| Authentication      | 90%      |
| Dashboard API       | 100%     |
| Backend Integration | 30%      |
| CRUD Operations     | 10%      |
| Charts Integration  | 20%      |
| Testing             | 0%       |

---

# Project Structure

```text
src/
│
├── components/
│   ├── layout/
│   ├── shared/
│
├── context/
│
├── lib/
│
├── pages/
│   ├── Dashboard.tsx
│   ├── Patients.tsx
│   ├── Records.tsx
│   ├── Analytics.tsx
│   ├── Login.tsx
│   ├── Settings.tsx
│
├── App.tsx
├── main.tsx
```

---

# Running the Frontend

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:3000
```

---

# Backend Requirement

The frontend requires the Flask backend to be running.

Backend server:

```text
http://127.0.0.1:5000
```

Example API:

```text
POST /api/login
GET  /api/dashboard
```

---

# Upcoming Features

* Complete API integration
* Role-based routing (Admin/Doctor)
* Protected routes
* Dynamic dashboard charts
* Patient management
* Medical record management
* AI prediction integration
* Notifications
* Profile management
* Settings persistence
* Responsive improvements

---

# Known Limitations

* Several pages still use mock data.
* Charts are currently static.
* CRUD functionality is not yet implemented.
* Role-based dashboard rendering is under development.
* Error handling and validation are being improved.

---

# Future Goals

* Fully replace Flask-rendered pages with the React frontend.
* Connect all modules to REST APIs.
* Improve security with protected routes and role-based access.
* Optimize performance and responsiveness.
* Prepare the application for production deployment.

---

## 👨‍💻 Development Note

This frontend is currently in the **development phase**. While the UI and navigation are largely complete, backend integration is ongoing. Some components display mock data until their corresponding Flask APIs are implemented. The goal is to deliver a fully functional, API-driven EHR interface with separate experiences for administrators, doctors, and healthcare staff.

