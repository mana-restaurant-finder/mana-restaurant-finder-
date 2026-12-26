# 🍽️ Mana Restaurant Finder

**Discover restaurants near you and across Krishna District, Andhra Pradesh!**

Mana Restaurant Finder is a free, bilingual (English and Telugu) website that helps users discover restaurants, cafes, and fast-food outlets.

## ✨ Features

- 🔎 Search for restaurants and food places.
- 📍 Find nearby restaurants using your location.
- 🗺️ Interactive map using OpenStreetMap and Leaflet.
- 🍕 Browse food places by category.
- ❤️ Save favourite restaurants.
- 🌐 English and Telugu language support.
- 📱 Responsive design for desktop and mobile.
- 🧭 Get directions to restaurants.

## 🛠️ Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- OpenStreetMap
- Leaflet.js
- Nominatim and Overpass API

## 💻 Requirements

- Windows 10 or Windows 11
- Node.js 18 or later
- Internet connection
- Web browser (Chrome, Edge, or Firefox)

## 🚀 Installation and Setup

### 1. Download the project

Download or clone this repository to your computer.

### 2. Open the project folder

Open Command Prompt inside the project folder.

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
npm start
```

### 5. Open the website

Visit:

```text
http://localhost:3000
```

Your Mana Restaurant Finder website should now be running!

## 🌍 Data Sources

This project uses free OpenStreetMap community services:

- OpenStreetMap
- Nominatim
- Overpass API

**Note:** Restaurant information depends on available community map data. Some locations may be missing or outdated. Public services may have usage limits or temporary downtime.

## ☁️ Free Deployment

The application can be deployed using Render's free web service plan, subject to its usage limits.

1. Upload the project to GitHub.
2. Sign in to Render.
3. Select **New → Web Service**.
4. Connect your GitHub repository.
5. Use these settings:

| Setting | Value |
|---|---|
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Plan | Free |

6. Click **Deploy**.

Render will provide a public website URL when deployment succeeds.

## 📂 Project Structure

```text
mana-restaurant-finder/
│
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── .env.example
├── .gitignore
├── package.json
├── render.yaml
├── README.md
└── server.js
```

## 🧪 Testing

Check the following features after starting the application:

- Open the website.
- Search for restaurants.
- Try the category filters.
- Test the map.
- Allow location permission and try nearby search.
- Save and remove favourites.
- Switch between English and Telugu.

You can also check the server health at:

```text
http://localhost:3000/api/health
```

## 👨‍💻 Project Information

**Project Name:** Mana Restaurant Finder

**Platform:** Website

**Coverage:** Nearby locations and Krishna District, Andhra Pradesh

**Languages:** English and Telugu

**License:** Not specified

---

*Made to help people discover local food places easily. ❤️*
