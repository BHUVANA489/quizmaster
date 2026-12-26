# QuizMaster

A responsive online quiz application built with React. Register, pick a category, take a timed quiz and review your answers.

## Features
- User registration, login and logout
- 8 categories: HTML, CSS, JavaScript, React JS, Core Java, C, C++ and Python
- 20 questions per quiz, shuffled on every attempt
- 20-minute countdown with automatic submission
- Question navigation panel and submit confirmation
- Results with score, percentage and pass/fail status
- Answer review with explanations
- Dashboard with quiz history and scores
- Leaderboard with demo data
- Category search, difficulty filter and dark mode

## Tech Stack
React, Vite, React Router, Context API, Bootstrap 5, Lucide icons, LocalStorage

## Getting Started
```bash
git clone https://github.com/BHUVANA489/quizmaster.git
cd quizmaster
npm install
npm run dev
```
Open the local address shown in the terminal.

## Note
This is a frontend-only demo. Accounts and results are saved in your browser's LocalStorage, and passwords are not encrypted, so don't use a real password.

## Future Improvements
- Admin dashboard to manage categories and questions
- SQL, Aptitude and General Knowledge quizzes
- Toast notifications and loading animations
