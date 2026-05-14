# AI Learning Platform - Mini MVP

## Overview

AI Learning Platform is a mini full-stack learning platform.

The system allows a learner to:
- Create a learner profile
- Choose a learning category and sub-category
- Write a learning prompt
- Receive an AI-style generated lesson
- View personal learning history

The project also includes a simple admin dashboard that displays all prompts created in the system.

## Main Features

- Create learner with name and phone
- Load categories and sub-categories from MongoDB
- Submit a prompt
- Generate a lesson through a separated AI service layer
- Save prompt and response in MongoDB
- View learner history
- View admin dashboard with all prompts

## Tech Stack

### Frontend
- React
- Vite
- CSS

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB Atlas

### AI
- AI service layer
- Supports mock mode
- Can be connected to OpenAI by adding an API key in the environment variables

## Project Structure

```text
ai-learning-platform
├── client
│   ├── src
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
├── server
│   ├── src
│   │   ├── config
│   │   │   └── db.js
│   │   ├── controllers
│   │   │   ├── categoryController.js
│   │   │   ├── promptController.js
│   │   │   └── userController.js
│   │   ├── models
│   │   │   ├── Category.js
│   │   │   ├── Prompt.js
│   │   │   ├── SubCategory.js
│   │   │   └── User.js
│   │   ├── routes
│   │   │   ├── categoryRoutes.js
│   │   │   ├── promptRoutes.js
│   │   │   └── userRoutes.js
│   │   ├── services
│   │   │   └── aiService.js
│   │   ├── app.js
│   │   └── seed.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Database Collections

### users
Stores learner details.

Fields:
- name
- phone
- created_at

### categories
Stores main learning categories.

Fields:
- name

### subcategories
Stores sub-categories connected to categories.

Fields:
- name
- category_id

### prompts
Stores learner prompts and generated responses.

Fields:
- user_id
- category_id
- sub_category_id
- prompt
- response
- created_at

## API Endpoints

### Users

```text
POST /api/users
GET /api/users
```

### Categories

```text
GET /api/categories
GET /api/categories/:categoryId/subcategories
```

### Prompts

```text
POST /api/prompts
GET /api/prompts/user/:userId
GET /api/prompts
```

## Environment Variables

### Server

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o-mini
AI_MODE=mock
```

### Client

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

## How To Run The Project

### 1. Install Backend

```bash
cd server
npm install
```

### 2. Run Seed Data

```bash
npm run seed
```

### 3. Start Backend

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### 4. Install Frontend

Open a second terminal:

```bash
cd client
npm install
```

### 5. Start Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## How To Use

1. Enter learner name and phone.
2. Click "Create user".
3. Select a category.
4. Select a sub-category.
5. Write a learning question.
6. Click "Generate lesson".
7. View the generated lesson.
8. View the learner history and admin dashboard.

## AI Service

The project includes a dedicated AI service file:

```text
server/src/services/aiService.js
```

This keeps the AI logic separated from the controllers.

Currently, the project can run in mock mode using:

```env
AI_MODE=mock
```

This allows the project to run locally without depending on external API availability.

To connect the system to OpenAI, add a valid API key to:

```env
OPENAI_API_KEY=your_openai_api_key
```

and change:

```env
AI_MODE=openai
```

## Assumptions

- This project is a mini MVP.
- Authentication is not included in this version.
- Admin dashboard is open in this MVP version.
- MongoDB Atlas is used as the database.
- Environment variables are not committed to GitHub.
- The AI logic is separated so it can be replaced or upgraded easily.

## Future Improvements

- Add real authentication
- Add admin login
- Add pagination and filtering
- Add tests
- Add Swagger/OpenAPI documentation
- Deploy the project online
- Improve UI and add loading states