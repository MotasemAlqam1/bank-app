# Bank App

A simple bank account management application built with React as a learning project at Orange Coding Academy.

## Features

- Display bank accounts in reusable cards.
- Add and delete bank accounts.
- Automatically update the total number of accounts.
- Save account data in Local Storage.
- Share application state using Context API.
- Navigate between pages without a full page reload.
- Display a message when no accounts are available.

## Technologies

- React
- JavaScript (ES6+)
- Vite
- React Router DOM
- Context API
- HTML5 and CSS3
- Local Storage

## React Concepts Practiced

- Functional Components and JSX
- Props and State
- Hooks: `useState`, `useEffect`, `useContext`, and `useNavigate`
- Event Handling and Controlled Forms
- Passing Functions as Props and Prop Drilling (before refactoring to Context)
- List Rendering and Keys
- Conditional Rendering
- Immutable State Updates using the Spread Operator and `filter()`
- Client-side Routing

## Getting Started

Make sure Node.js and npm are installed.

```bash
git clone https://github.com/MotasemAlqam1/bank-app.git
cd bank-app
npm install
npm run dev
```

Open the local URL displayed in the terminal.

To create a production build:

```bash
npm run build
```

## Pages

| Page | Route | Description |
| --- | --- | --- |
| Home | `/` | View and delete accounts and see the total count. |
| Add Account | `/add-account` | Create a new bank account. |
| About | `/about` | Learn about the application. |

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Main.jsx
│   ├── AccountCard.jsx
│   └── AccountForm.jsx
├── context/
│   └── BankContext.jsx
├── data/
│   └── initialState.js
├── pages/
│   ├── Home.jsx
│   ├── AddAccount.jsx
│   └── About.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Disclaimer

This is a frontend educational project. It does not connect to a real banking system or database. Use sample data only; do not store sensitive financial or personal information in Local Storage.

## Author

**Motasem Alqam**  
Full Stack Developer Trainee — Orange Coding Academy

[GitHub](https://github.com/MotasemAlqam1)
