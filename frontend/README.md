# AI Conversational Form Builder

This project is a **full-stack AI-powered form generation system** that allows users to create and refine complex web forms through natural language conversation.

The system uses a **React frontend** and **Node.js backend**.  
The backend manages the conversational logic, validates schemas, and handles retry mechanisms.  
The frontend renders forms dynamically using **JSON Schema** and updates in real time.

The entire application is containerized using **Docker Compose** for one-command startup.

---

# 🚀 Features

## Conversational Form Creation
Users can describe a form using natural language:

Example:

Create a form with name and email


The system converts the request into a **JSON Schema** and renders the form automatically.

---

## Multi-Turn Conversations
Users can refine forms across multiple prompts.

Example:

Create signup form with email
Add password field


The backend stores conversation state and updates the schema version.

---

## Ambiguity Detection
If a request is unclear, the system asks clarification questions instead of generating an incorrect schema.

Example:


Make a form for booking a meeting room


Response:


What information should the user provide to book the room?
Should the form include date and time selection?


---

## JSON Schema Validation
Every generated schema is validated using **AJV** to ensure it is valid JSON Schema.

---

## Retry Mechanism
If schema validation fails, the backend automatically retries generation up to **3 attempts**.

A mock testing parameter allows validation of this behavior.

Example:


POST /api/form/generate?mock_llm_failure=3


If all attempts fail:


500 Internal Server Error
{
"error": "Failed to generate valid schema after multiple attempts."
}


---

## Dynamic Form Rendering
Forms are rendered using **React JSON Schema Form (@rjsf/core)**.

The UI updates instantly when a new schema is received.

---

## Conditional Field Logic
Custom schema property `x-show-when` allows conditional field visibility.

Example:

```json
{
  "sendNewsletter": {
    "type": "boolean",
    "title": "Subscribe?"
  },
  "emailFrequency": {
    "type": "string",
    "title": "Email Frequency",
    "x-show-when": {
      "field": "sendNewsletter",
      "equals": true
    }
  }
}

The field only appears when the condition is satisfied.

Schema Diff Panel

When a schema changes between conversation turns, the UI shows a diff panel indicating additions or modifications.

Example:

+ password
Export Panel

Users can export generated forms in multiple ways:

Feature	Description
Export JSON	Download schema file
Copy Code	Copy React form snippet
Copy Curl	Copy API request
🏗 System Architecture

The system uses a client-server architecture.


User
│
▼
React Frontend (Chat + Form Renderer)
│
▼
Backend API (Node.js / Express)
│
▼
Schema Validation (AJV)
│
▼
Conversation Memory
│
▼
Response Schema → Frontend

Frontend Responsibilities

Chat interface

Real-time form rendering

Schema diff visualization

Export functionality

Backend Responsibilities

Prompt interpretation

Conversation state management

Schema validation

Retry logic

Ambiguity detection

📦 Project Structure

ai-form-builder
│
├ docker-compose.yml
├ README.md
│
├ backend
│   ├ Dockerfile
│   ├ server.js
│   ├ routes
│   │   └ formRoutes.js
│   ├ utils
│   │   └ schemaValidator.js
│   └ .env.example
│
└ frontend
├ Dockerfile
├ src
│   ├ App.jsx
│   ├ components
│   └ store
└ package.json

⚙️ Environment Variables

Create .env inside backend/.

Example:


API_PORT=8080
LLM_API_KEY=your_llm_api_key_here


.env.example is provided for reference.

🐳 Running the Application

The entire application starts using one command.


docker-compose up --build


After startup:

Frontend:


http://localhost:5173


Backend health endpoint:


http://localhost:8080/health


Expected response:

{
"status": "healthy"
}
🧪 Testing the API

Example request:


POST /api/form/generate


Body:

{
  "prompt": "Create a form with name and email"
}

Example response:

{
  "formId": "123",
  "conversationId": "123",
  "version": 1,
  "schema": {
    "type": "object",
    "properties": {
      "name": { "type": "string" },
      "email": { "type": "string" }
    }
  }
}
🧠 Design Decisions
JSON Schema

Using JSON Schema allows the system to define form structure, validation rules, and conditional logic in a standardized format.

Backend Validation

Schema validation ensures reliability and prevents invalid schemas caused by AI generation errors.

Retry Logic

Retry logic improves robustness by automatically correcting generation errors.

Conversation State

Conversation state is stored in an in-memory Map keyed by conversationId.

Containerization

Docker ensures consistent environments and enables simple deployment with a single command.

🔒 Security Considerations

Input validation prevents malformed prompts.

Schema validation prevents invalid UI rendering.

Server-side validation protects against malformed AI outputs.

📈 Possible Future Improvements

Integrate real LLM providers (OpenAI / Claude / Gemini)

Store conversations in Redis or database

Add authentication

Add UI themes and customization