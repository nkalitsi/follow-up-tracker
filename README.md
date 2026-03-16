# Follow Up Tracker
A lightweight web app for managing conversations, relationships, and next steps. Built to help users remember who they talked to, what they discussed, and when to follow up; without the overhead of a full CRM.

## Description
Follow Up tracker us a simple React application for logging conversations and tracking follow-ups across personal and professional contexts. Instead of focusing on analytics, Follow Up Tracker focuses on continuity so conversations don't fall through the cracks.

## Core Features
- Log conversations with notes and context
- Attach follow up actions with due date
- Track follow up status

## Tech Stack
- Frontend: React + TypeScript
- State Management: React Hooks
- Backend: Node.js
- Styling: Bootstrap
Note: As this repo serves as a POC, data is stored in JSON file within Backend. Further updates may include a migration to MongoDB

## Running Locally
### Prerequisities
- Node.js (v18+ recommended!)
- npm or yarn

1. Clone repository
```
git clone https://github.com/nkalitsi/follow-up-tracker.git
```
2. Install Dependencies
Install dependencies for both frontend and backend
```
cd backend
npm install

cd ../frontend
npm install
```
3. Run frontend
```
npm run dev
```
4. Run Backend
In new terminal at project root
```
cd backend
npm run dev
```
