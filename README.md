# Project Atlas

## Enterprise Design System Management Platform

Project Atlas is a prototype of an enterprise design system management platform. It explores how organisations can centralise reusable UI components, manage design tokens, establish component governance workflows, monitor design-system activity, and make design-system knowledge easier to access through an AI assistant.

The project includes a locally running React frontend and Django REST Framework backend, with a locally hosted language model powering the assistant.

**Project classification:** Working prototype  
**Development environment:** Local  
**Deployment status:** Not deployed to production

---

## 1. Product Overview

As organisations scale their digital products, maintaining a consistent design language across teams and applications becomes increasingly difficult. UI components, design tokens, usage guidelines, and accessibility information can become fragmented across tools and documentation.

Project Atlas explores a centralised platform to help design-system stakeholders manage these resources and coordinate their lifecycle.

### Product Objectives

- Provide a central catalogue of reusable UI components.
- Organise design tokens across key design categories.
- Make component descriptions, usage guidelines, code examples, and accessibility guidance accessible.
- Demonstrate a component review and publishing workflow.
- Provide visibility into component status and design-system activity.
- Introduce an AI assistant for querying available design-system information.

## 2. Platform Modules

| Module | Purpose |
|---|---|
| Dashboard | Overview of design-system information and activity. |
| Component catalogue | Browse and search reusable UI components. |
| Component details | View component metadata, versions, usage guidelines, code examples, and accessibility guidance. |
| Design tokens | Explore token records across colours, typography, spacing, radius, and shadows. |
| Documentation | Present design-system documentation and guidance. |
| Governance | Demonstrate component review and status-management workflows. |
| Analytics | Display prototype-level component status summaries and metrics. |
| Atlas AI | Ask questions about available components and design tokens using a locally hosted language model. |

Some interface areas use illustrative sample content. Not every displayed item or metric is backed by a live backend record.

## 3. Technology Architecture

```text
                 PROJECT ATLAS
                       |
          +------------+------------+
          |                         |
       FRONTEND                  BACKEND
   React + TypeScript        Python + Django
       + Vite                REST Framework
          |                         |
          |                    SQLite Database
          |                         |
          +------ REST API ---------+
                                    |
                              Atlas AI Endpoint
                                    |
                              Ollama Service
                                    |
                                Qwen3 1.7B
```

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS 4

### Backend

- Python
- Django
- Django REST Framework
- django-filter
- SQLite

### AI Integration

- Ollama
- Qwen3 1.7B

## 4. Backend Data Model

The backend includes two primary models.

### Component

Stores component information including:

- Name and description
- Category
- Version
- Owner
- Status
- Usage guidelines
- Code example
- Accessibility guidelines
- Creation and update timestamps

The backend defines these component statuses:

- Draft
- Pending Review
- Published
- Rejected

### DesignToken

Stores design-token information including:

- Name
- Category
- Value
- Description
- Creation and update timestamps

The supported token categories are Colours, Typography, Spacing, Radius, and Shadows.

## 5. API Overview

The Django REST Framework backend exposes the following routes:

| Endpoint | Description |
|---|---|
| `/api/components/` | List and create component records, subject to permissions. |
| `/api/components/{id}/` | Retrieve, update, or delete an individual component, subject to permissions. |
| `/api/design-tokens/` | List and manage design-token records, subject to permissions. |
| `/api/design-tokens/{id}/` | Retrieve, update, or delete an individual design token, subject to permissions. |
| `/api/assistant/` | Submit a question to the Atlas AI assistant. |
| `/api/csrf/` | Initialise a CSRF cookie for frontend requests. |

The component API supports filtering by category and status, searching across selected fields, and ordering results. The design-token API supports category filtering, searching, and ordering.

### Permissions

The backend uses Django REST Framework permissions.

- Read operations are available according to the configured API permission rules.
- Write operations for components and design tokens are restricted to authenticated superusers or members of the `Design System Admin` group.
- The assistant endpoint requires authentication.

## 6. Atlas AI Assistant

Atlas AI connects the platform to a locally hosted Ollama language model.

The current implementation:

1. Receives a question from the frontend.
2. Extracts keywords from the question.
3. Searches published component records and design-token records for relevant information.
4. Supplies the retrieved records as context to the language model.
5. Returns the generated answer and associated source information.

The current retrieval implementation is keyword-based. It does not use vector embeddings or a vector database and should not be described as a production-grade RAG system.

The assistant depends on the local Ollama service and the configured Qwen3 1.7B model.

## 7. Run Locally

### Prerequisites

- Python
- Node.js and npm
- Ollama, if using the AI assistant

### Backend Setup

From the `backend` directory:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend address:

`http://127.0.0.1:8000`

### Frontend Setup

Open a second terminal in the `frontend` directory:

```powershell
npm ci
npm run dev
```

Frontend address:

`http://127.0.0.1:8443`

Use `127.0.0.1` for the frontend address with the current CSRF configuration.

### AI Model Setup

Install and start Ollama, then download the configured model:

```powershell
ollama pull qwen3:1.7b
```

Ensure the Ollama service is running before using the assistant.

## 8. Repository Structure

```text
ProjectAtlas/
├── frontend/
│   ├── .figma/
│   │   └── make/
│   │       └── site.json
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   ├── .gitattributes
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── backend/
│   ├── components/
│   │   ├── migrations/
│   │   │   ├── 0001_initial.py
│   │   │   ├── 0002_designtoken.py
│   │   │   └── 0003_component_accessibility_guidelines_and_more.py
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── ai_test.py
│   │   ├── apps.py
│   │   ├── models.py
│   │   ├── permissions.py
│   │   ├── serializers.py
│   │   ├── tests.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── config/
│   │   ├── __init__.py
│   │   ├── asgi.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── manage.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

## 9. Prototype Scope and Limitations

Project Atlas demonstrates a working product concept and selected end-to-end workflows. It has not been prepared or validated for production deployment.

Current limitations include:

- The application is configured for local development.
- SQLite is used as the local database.
- The frontend API address is configured for the local backend.
- Some dashboard figures, documentation content, activity information, and catalogue examples are illustrative or static.
- Displayed analytics are prototype-level summaries, not verified organisational usage or adoption measurements.
- The AI assistant uses basic keyword-based retrieval and a locally hosted language model.
- Authentication and permissions use the configured Django mechanisms; a complete enterprise identity-management experience is not implemented.
- Automated application test coverage is not yet implemented.
- Production infrastructure, deployment automation, monitoring, scalability, security hardening, and operational support are outside the current prototype scope.

The local Django settings include development defaults. These must be reviewed and replaced before any deployment beyond a local environment.

## 10. Project Purpose

Project Atlas explores the product and technical considerations involved in creating a centralised enterprise design-system management experience.

It brings together component management, design tokens, governance workflows, analytics, API integration, and locally integrated AI functionality in one working prototype.
