# RockPaperSnap 🎮

An interactive **Rock Paper Scissors** mobile application built with **React Native**, **TypeScript**, and **Expo Router** for Mobile Application Development (Practical Tutorial 05).

## Features
- **Custom Splash Screen**: Configured via `app.json` with a custom game logo.
- **Interactive Arena**: Manages player/computer choices, randomized AI moves, win/draw/loss state, and live scoreboard updates using React `useState`.
- **File-Based Tab Navigation**: Implements bottom tab navigation (`Play Game` and `Rules`) using Expo Router and `@expo/vector-icons`.
- **Responsive Flexbox UI**: Styled with React Native `StyleSheet` using semantic color feedback.

## Project Structure
- `app/_layout.tsx` – Root stack navigator
- `app/(tabs)/_layout.tsx` – Bottom tab bar configuration
- `app/(tabs)/index.tsx` – Main game engine and UI arena
- `app/(tabs)/rules.tsx` – Scrollable game rules screen
- `Output_Screens/` – Application output screenshots

## Running the App
```bash
npm install
npx expo start -c