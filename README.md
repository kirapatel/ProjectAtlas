# Project Atlas

## Enterprise Design System Management Platform

Project Atlas is a working prototype of an enterprise design system management platform. It explores how organisations can centralise reusable UI components, manage design tokens, establish component governance workflows, monitor design-system activity, and make design-system knowledge easier to access through an AI assistant.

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
| Component Catalogue | Browse and search reusable UI components. |
| Component Details | View component metadata, versions, usage guidelines, code examples, and accessibility guidance. |
| Design Tokens | Explore token records across colors, typography, spacing, radius, and shadows. |
| Documentation | Present design-system documentation and guidance. |
| Governance | Demonstrate component review and status-management workflows. |
| Analytics | Display prototype-level component status summaries and calculated metrics. |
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
- Vite 8
- Tailwind CSS 4

### Backend

- Python 3.12–3.15
- Django 6.1.4
- Django REST Framework
- django-filter
- SQLite

### AI Integration

- Ollama local service
- Qwen3 1.7B language model
- Python Ollama client library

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

The supported component categories are:

- Buttons
- Forms
- Navigation
- Cards
- Modals
- Other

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

The supported token categories are:

- Colors
- Typography
- Spacing
- Radius
- Shadows

## 5. API Overview

The Django REST Framework backend exposes the following routes:

| Endpoint | Description |
|---|---|
| `/api/components/` | List and create component records, subject to permissions. |
| `/api/components/{id}/` | Retrieve, update, or delete an individual component, subject to permissions. |
| `/api/design-tokens/` | List and create design-token records, subject to permissions. |
| `/api/design-tokens/{id}/` | Retrieve, update, or delete an individual design token, subject to permissions. |
| `/api/assistant/` | Submit a question to the Atlas AI assistant. |
| `/api/csrf/` | Initialise a CSRF cookie for frontend requests. |

### Component API

The component API supports:

- Filtering by category and status
- Searching by name, description, and owner
- Ordering by name, creation timestamp, and update timestamp

### Design Token API

The design-token API supports:

- Filtering by category
- Searching by name, value, and description
- Ordering by name and creation timestamp

The backend uses page-number pagination with a configured page size of 10.

### Permissions and Authentication

The backend uses Django REST Framework permissions and authentication.

- Component and design-token read requests do not require authentication.
- Unauthenticated users can retrieve published components.
- Authenticated superusers and members of the `Design System Admin` group can access all component records.
- Design-token records are readable without authentication.
- Write operations for components and design tokens are restricted to authenticated superusers or members of the `Design System Admin` group.
- The Atlas AI assistant endpoint requires authentication.

Session Authentication and Basic Authentication are configured in the backend. The frontend uses session cookies and CSRF tokens for authenticated requests.

## 6. Atlas AI Assistant

Atlas AI connects the platform to a locally hosted Ollama language model.

### How It Works

1. Receives a question from the frontend.
2. Extracts searchable keywords from the question after excluding a predefined list of common stop words.
3. Searches published component records and design-token records using case-insensitive keyword matching.
4. Retrieves up to five component records and five design-token records from the searches.
5. Supplies the retrieved records and the user's question to the language model.
6. Returns the question, generated answer, and retrieved source records in the API response.

Component retrieval searches:

- Names
- Descriptions
- Usage guidelines
- Code examples
- Accessibility guidelines

Design-token retrieval searches:

- Names
- Categories
- Values
- Descriptions

The retrieval process uses basic OR-based keyword matching and does not rank results by relevance.

Questions that produce no searchable keywords may return the first five available published component records and the first five available design-token records rather than keyword-matched results.

The language model is instructed to answer using only the supplied design-system information and to state when the requested information is unavailable. This is a prompt instruction, not a guarantee that every generated response will strictly follow it.

Each question is processed independently. Previous conversation turns are not included in subsequent requests, so the current implementation does not provide conversational memory.

The current retrieval implementation is keyword-based. It does not use vector embeddings or a vector database and should not be described as a production-grade RAG system.

The assistant depends on the local Ollama service and the configured `qwen3:1.7b` model. The backend communicates with Ollama through the Python `ollama` client library.

## 7. Run Locally

### Prerequisites

- Python 3.12–3.15
- Node.js 20.19+ or 22.12+, and npm
- Ollama, if using the AI assistant

Django 6.1.4 supports the stated Python range. The complete pinned dependency set has not been independently tested across every Python version and platform.

### Backend Setup

Open a terminal in the project directory and navigate to the backend:

```powershell
cd backend
```

Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```powershell
pip install -r requirements.txt
```

Apply database migrations:

```powershell
python manage.py migrate
```

Create an administrator account:

```powershell
python manage.py createsuperuser
```

Follow the prompts to set up the administrator username, email address, and password.

Start the Django development server:

```powershell
python manage.py runserver
```

**Backend address:** `http://127.0.0.1:8000`

### Administrator Login

The Atlas AI assistant and component and design-token write operations require authentication.

After starting the backend:

1. Open `http://127.0.0.1:8000/admin/` in your browser.
2. Sign in using the administrator account created during backend setup.
3. Keep the same browser session when opening the frontend.

The frontend uses Django session cookies and CSRF tokens for authenticated requests. Use the `127.0.0.1` address for both the backend and frontend rather than mixing it with `localhost`.

### Frontend Setup

Open a second terminal in the project directory and navigate to the frontend:

```powershell
cd frontend
```

Install the dependencies:

```powershell
npm ci
```

Start the Vite development server:

```powershell
npm run dev
```

**Frontend address:** `http://127.0.0.1:8443`

### AI Model Setup

Install Ollama and ensure its service is running. Download the configured model:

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
│   │   ├── .gitattributes
│   │   └── favicon.png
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
│   │   │   ├── 0003_component_accessibility_guidelines_and_more.py
│   │   │   └── __init__.py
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

Project Atlas is a working prototype intended to demonstrate design-system management concepts and selected technical workflows.

Current limitations include:

- The application runs locally and is not deployed to production.
- Dashboard headline figures, recent activity, notifications, profile information, and documentation entries include static illustrative content.
- The component catalogue combines backend records with static fallback examples.
- The frontend currently reads only the first page of component and design-token API results. Since the backend page size is 10, records on subsequent pages are not currently loaded into the frontend.
- The frontend maps backend component statuses for display: `Published` appears as `Stable`, and `Pending Review` appears as `Review`. Some other displayed statuses, such as `Beta`, are used by static sample components and are not defined as backend component statuses.
- Component detail views use backend descriptions, ownership, guidelines, code examples, and accessibility information when available. Static example content or generic fallback information is used when matching information is unavailable. Component previews are illustrative interface examples rather than rendered production components.
- The Design Tokens interface displays database-backed color and spacing records, as well as other token categories when records are available. Its Typography showcase uses hard-coded visual examples; database-backed Typography records, if present, appear in the generic Other design tokens section.
- Governance review rows are generated from components marked for review. Some review descriptions and date/status labels are illustrative placeholders. The Approve and Reject actions send status updates to the backend for records with database IDs. The review filter tabs are presentation controls and do not currently implement separate filtering workflows.
- The Analytics module calculates component status summaries and category counts from the displayed component collection, which may include backend records from the first API page and static fallback examples.
- The percentage labelled "Published adoption" represents the proportion of displayed components marked `Stable` relative to the total displayed component collection. It does not measure actual component reuse, adoption across products, or organisational usage.
- The Analytics interface displays "Live data" and "this month" labels, but these are presentation labels rather than independently tracked live or monthly activity measurements.
- These analytics are prototype-level calculations, not verified organisational usage or adoption measurements.
- The AI assistant uses keyword-based retrieval rather than vector search or semantic retrieval.
- The assistant does not maintain conversation history between questions.
- The backend API address is hard-coded in the frontend as `http://127.0.0.1:8000`.
- The backend currently uses SQLite.
- Automated backend tests have not yet been implemented. The current backend `tests.py` file contains only the default placeholder, and the frontend package scripts do not define a test command.
- The Django configuration includes development defaults, including `DEBUG=True` and a fallback development secret key. These settings must be replaced and reviewed before any deployment beyond a local environment.

The prototype should not be interpreted as a production-ready enterprise platform.

## 10. Project Purpose

Project Atlas demonstrates how an enterprise design system management platform can bring component management, design-token organisation, governance workflows, analytics, and AI-assisted design-system knowledge access into one interface.

It serves as a practical exploration of product architecture, full-stack integration, API-driven workflows, and AI integration within an enterprise product context.
