# Finance Dashboard UI

## Overview

This project is a frontend Finance Dashboard built to present financial data in a clear and structured way. The goal of the application is to help users quickly understand their financial position, review transactions, and identify spending patterns.

The focus of this project is on building a clean user interface, organizing components effectively, and managing application state in a simple and maintainable way. The project does not rely on a backend and uses mock data to simulate real-world usage.

---

## Features

### Dashboard Overview

The main dashboard provides a summary of financial data through key metrics such as total balance, total income, and total expenses. These values are presented using simple and readable cards.

A time-based visualization is included to show how the balance changes over time. In addition, a category-based chart is used to represent how spending is distributed across different categories.

---

### Transactions Section

The application includes a transaction list that displays essential details such as date, amount, category, and type (income or expense).

Users can interact with this section through:

* Search functionality to quickly find specific transactions
* Filtering options based on type or category
* Basic sorting to organize the data

This section is designed to be simple and easy to navigate, even with larger datasets.

---

### Role-Based Interface

A basic role-based system is implemented to demonstrate conditional UI rendering.

* Viewer role: Can only view financial data
* Admin role: Can add or edit transactions

A dropdown is provided to switch between roles, allowing the behavior of the interface to change accordingly. This is handled entirely on the frontend.

---

### Insights Section

The dashboard includes a section that highlights useful financial insights derived from the available data.

Examples include:

* Highest spending category
* Monthly comparison of income and expenses
* Observations based on user activity

This helps users quickly understand trends without manually analyzing the data.

---

## Tech Stack

The project is built using the following technologies:

* React for building the user interface
* TypeScript for type safety and better code structure
* CSS for styling and layout

---

## State Management

Application state is handled using React hooks. The state includes:

* Transactions data
* Selected filters and search input
* Current user role

The structure is kept simple while ensuring that the data flow remains clear and predictable.

---

## Responsiveness

The interface is designed to work across different screen sizes. Layout adjustments are made to ensure usability on both desktop and smaller devices.

---

## How to Run the Project

To run the project locally:

1. Install dependencies:
   npm install

2. Start the development server:
   npm run dev

3. Open the application in your browser using the provided local URL.

---

## Live Demo

(Add your deployed link here)

---

## Repository

(Add your GitHub repository link here)

---

## Additional Notes

The project is intentionally kept focused on frontend functionality and user experience. Mock data is used to simulate real scenarios, and the structure is designed in a way that it can be extended easily in the future.

---

## Conclusion

This project demonstrates the ability to design and implement a functional dashboard interface using modern frontend tools. It reflects an approach that prioritizes clarity, usability, and maintainability over unnecessary complexity.
