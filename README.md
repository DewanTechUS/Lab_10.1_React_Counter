# React Counter with useEffect (Lab 1: React Counter with useEffect)

##  Author
Dewan Mahmud (Rocky)
Software Engineering Student at Per Scholas

This project is **Lab 1: React Counter with useEffect** from the **Advanced React module at Per Scholas**.

The goal of this lab is to demonstrate correct usage of `useState` and `useEffect`, including side effects, cleanup functions, and state dependencies.


## Features

- Display and update a counter value
- Increment and decrement controls
- Keyboard support (ArrowUp / ArrowDown)
- Auto-save counter value using `localStorage`
- History tracking of all count changes
- Reset button that clears count and history

## Concepts Demonstrated

- React functional components
- `useState` for managing multiple pieces of state
- `useEffect` for side effects
- Effect dependency arrays
- Cleanup functions to prevent memory leaks
- Functional state updates
- Browser event handling

## Project Structure
 -  src/
 -  components/
 -  ReactCounter.tsx
 -  App.tsx
 -  main.tsx

## How to Run the Project
- npm install
- npm run dev
Open the browser and interact with the counter using buttons or keyboard arrows.

## Reflection
I broke the project into smaller features and tested them one by one. While building it, I used console.log to understand how the state was changing and when useEffect was running. I also limited the counter to -10 and 10 just to test edge cases and explore how this kind of logic could be useful in the future. Overall, this lab was a great hands-on practice for learning React hooks.

