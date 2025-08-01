# 🎬 CinemaHunt – React Movie Search App

CinemaHunt is a simple, functional movie search application built using **React**.  
It allows users to search for movies by title and displays matching results using data fetched from the [OMDb API](https://www.omdbapi.com/).

> 🚀 This project was created as a quick revision tool to brush up on core React concepts like state management, props, API calls, and conditional rendering.

---

## ✨ Features

- 🔍 Search for movies by title
- 🎞️ Displays movie title, release year, poster, and type
- 📡 Fetches data from the OMDb API in real-time
- 📦 Clean component-based structure
- 💅 Pure CSS styling (no external UI libraries)

---

## 🔧 Tech Stack

- **Frontend**: React, JavaScript, JSX, CSS
- **API**: [OMDb API](https://www.omdbapi.com/)

---

## 🖼️ Preview

<img width="1340" height="710" alt="sc1" src="https://github.com/user-attachments/assets/569a7960-db13-4e21-b4a0-33be69b65cf7" />

---

## 📁 Project Structure

    CinemaHunt-using-React/
    ├── public/
    │ └── search.svg
    ├── src/
    │ ├── components/
    │ │ └── MovieCard.jsx
    │ ├── App.js
    │ ├── App.css
    │ └── index.js
    ├── package.json
    └── README.md
    
---

## ⚙️ Getting Started

Follow these steps to run the project locally on your machine.

### 1. Prerequisites
- **Install Node.js and npm** from [https://nodejs.org/](https://nodejs.org/)
- Verify installation:
  ```bash
  node -v
  npm -v
### 2. Clone the Repository
  ```bash
    git clone https://github.com/Mirsab-Hussain-N/CinemaHunt-using-React.git
    cd CinemaHunt-using-React
  ```
### 3. Install Dependencies
  ```bash
    npm install
  ```
### 4. Get Your OMDb API Key
- Visit OMDb API – Get Your Key
- Register with an email to receive a free API key
- Click the confirmation link sent to your email to activate the key

### 5. Start the Application
In App.js, replace the API key string if needed:
  ```bash
  const API_url = 'http://www.omdbapi.com?apikey=YOUR_API_KEY';
  ```
Then run on ur terminal:
  ```bash
  npm start
  ```
The app will open at http://localhost:3000.

## 📝 License

This project is open-source and free to use for learning or demo purposes.

---

## 🙋‍♂️ Author

**Mirsab Hussain N**  
[GitHub](https://github.com/Mirsab-Hussain-N) • [Portfolio](https://mirsab-hussain-n.github.io/Mirsab-Hussain-N-Portfolio/#home) • [LinkedIn](https://linkedin.com/in/mirsab-hussain-n-6972ab2aa/)

---

## ⭐️ Star the Repo

If this project helped you revise React or inspired your own, consider giving it a ⭐️ on GitHub – it really helps!


