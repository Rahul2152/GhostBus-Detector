# 🚍 Real-Time Ghost Bus Detector

**Internship Project | Infotect Solutions | Data Analyst**

---

## Project Overview

The **Real-Time Ghost Bus Detector** is a cutting-edge solution for monitoring public transit vehicles.  
It detects and visualizes **live buses** and **ghost buses** (inactive or off-schedule vehicles) in real-time on a dynamic map, helping transit authorities optimize fleet operations and reduce inefficiencies.

- **Live buses:** Vehicles currently running on schedule  
- **Ghost buses:** Vehicles detected but not actively moving or off-route  
- **Real-time updates:** Bus locations and statuses refresh automatically  

This project combines **data analysis, Python backend, React frontend, and Docker deployment** to create a fully functional, real-time monitoring system.

---

## Features

- 🌐 Interactive map displaying all buses in real-time  
- 🔴 Red markers for **ghost buses**, 🟢 green markers for **normal buses**  
- 📊 Live count of normal vs ghost buses  
- 🛠 Fully dockerized for easy deployment  
- ⚡ Simulates real-time data for testing and demonstration  

---

## Tech Stack

- **Backend:** Python, FastAPI  
- **Frontend:** React.js, Leaflet.js (for maps)  
- **Containerization:** Docker & Docker Compose  
- **Database/Cache:** Redis (optional for real-time simulation)  

---

## Installation

1. Clone the repository:  
```bash
git clone https://github.com/<YourUsername>/ghostbus-detector.git
cd ghostbus-detector
# Ghost Bus Detector (local demo)

## Prereqs
- Docker & docker-compose
- OR Python 3.11 + Node 18 + Redis locally

## Quick run (docker-compose)
```bash
docker-compose up --build
