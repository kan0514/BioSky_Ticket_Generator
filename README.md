# Architecture Overview

## 1. High-Level Design
The app follows a decoupled Client-Server architecture.
- **Frontend:** React SPA (Single Page Application) using TypeScript. It uses **React Query** for state management because it simplifies server-state (caching, loading states, and synchronization) much better than Redux for this use case.
- **Backend:** Node.js with Express. I followed the **Route -> Controller -> Repository** pattern to keep business logic separate from database queries.

## 2. Data Model
- **Ticket:** Primary entity. Status and Priority are treated as strict strings (Enums) to match the business logic.
- **Comment:** Linked to Tickets via a Foreign Key (`ticketId`). This allows for an infinite number of comments per ticket without bloating the Ticket object.

## 3. Scalability & Performance
- **Search:** Implemented server-side. Searching through thousands of tickets on the client-side would lag the browser; the database (SQLite/SQL) is indexed and far more efficient at filtering.
- **Pagination:** The API supports `limit` and `page` params to prevent sending massive payloads at once.

## 4. Tradeoffs
- **Auth:** Skipped authentication (login/signup) to focus on the core ticket CRUD and comment requirements within the 3-day window.
- **Soft Delete:** Currently using hard deletes for simplicity, though soft deletes would be preferred in a production auditing environment.