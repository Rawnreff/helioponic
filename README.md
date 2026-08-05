# Helioponic — Smart Hydroponic Monitoring & Automation System

> End-to-end IoT system for monitoring and automating a 4-pump hydroponic setup: **ESP32 + Arduino Uno** (hardware) → **Mosquitto MQTT** (messaging) → **Python FastAPI + MongoDB** (backend) → **React Native / Expo** (mobile app).

This guide explains, step by step, how to set up and run the **entire project** on a fresh computer — from cloning the repository to seeing live sensor data on your phone.

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [Prerequisites](#2-prerequisites)
3. [Project Structure](#3-project-structure)
4. [Step 1 — Start the Backend Stack (Docker)](#step-1--start-the-backend-stack-docker)
5. [Step 2 — Verify the Backend](#step-2--verify-the-backend)
6. [Step 3 — Run the Mobile App](#step-3--run-the-mobile-app)
7. [Step 4 — Simulate Sensor Data (No Hardware Needed)](#step-4--simulate-sensor-data-no-hardware-needed)
8. [Step 5 — Register a User & Connect Your Device](#step-5--register-a-user--connect-your-device)
9. [Running the Backend Without Docker (Local Python)](#running-the-backend-without-docker-local-python)
10. [Hardware / Firmware Setup (ESP32 + Arduino Uno)](#hardware--firmware-setup-esp32--arduino-uno)
11. [Running Tests](#running-tests)
12. [Common Commands Cheat Sheet](#common-commands-cheat-sheet)
13. [Troubleshooting](#troubleshooting)

---

## 1. System Architecture

```
┌─────────────────────────────┐          ┌──────────────────────────────┐
│      ESP32 (MASTER)         │  Serial1 │     Arduino Uno (SLAVE)      │
│  • HC-SR04 ultrasonic       │◄────────►│  • 4x active-LOW relays      │
│  • TDS sensor               │  P1:/P2: │     POMPA1..4 (GPIO4-7)      │
│  • pH sensor                │  /P3:/P4:│  • Pump execution feedback   │
│  • WiFi + MQTT publisher    │  F1:-F4: │                             │
└──────────────┬──────────────┘          └──────────────────────────────┘
               │  MQTT (QoS 0/1) — topics: helioponic/*/uplink, */downlink
               ▼
      ┌──────────────────┐        REST + WebSocket        ┌───────────────┐
      │  Mosquitto MQTT  │◄──────────────────────────────►│  FastAPI      │
      │     (broker)     │                                 │  Backend      │
      └──────────────────┘                                 │  + MongoDB    │
                                                           └──────┬────────┘
                                                                  │ WebSocket
                                                                  ▼
                                                        ┌──────────────────┐
                                                        │  React Native    │
                                                        │  Mobile App      │
                                                        └──────────────────┘
```

| Component | Technology | Folder |
|-----------|------------|--------|
| Firmware (hardware) | Arduino (ESP32 + Uno) | `helioponic-firmware/` |
| MQTT broker | Eclipse Mosquitto 2 | `mosquitto/` + `docker-compose.yml` |
| Backend API | Python FastAPI + MongoDB 7 | `helioponic-backend/` |
| Mobile app | React Native (Expo) + TypeScript | `helioponic-mobile/` |
| Simulation tools | Python / Bash | `tools/` |

---

## 2. Prerequisites

Install these **before** starting. Versions are the minimums verified with this project.

| Tool | Version | Why you need it | Download / install |
|------|---------|-----------------|--------------------|
| **Git** | latest | Clone the repository | https://git-scm.com/downloads |
| **Docker Desktop** | latest | Runs MongoDB, Mosquitto & backend in one command | https://www.docker.com/products/docker-desktop/ |
| **Node.js** | 18+ | Runs the Expo mobile app | https://nodejs.org (LTS recommended) |
| **npm** | comes with Node | Install mobile dependencies | — |
| **Python** | 3.11+ | Run backend without Docker / run the simulator | https://www.python.org/downloads/ |
| **Expo Go** (phone) | **SDK 57** | Preview the mobile app on a real phone (must match the app's Expo SDK — the mobile app uses SDK 57) | https://expo.dev/go |
| **Arduino IDE** | latest | Flash firmware (optional — only for hardware) | https://www.arduino.cc/en/software |

> **Windows tip:** during Python installation, tick **"Add Python to PATH"**.

---

## 3. Project Structure

```
helioponic/
├── docker-compose.yml                 # MongoDB + Mosquitto + Backend orchestration
├── .env.example                       # Template for backend & mobile .env files
├── helioponic-backend/                # Python FastAPI backend
│   ├── app/
│   │   ├── main.py                    # App entrypoint & lifecycle
│   │   ├── core/                      # Config, DB connection, auth
│   │   ├── routers/                   # REST + WebSocket endpoints
│   │   ├── mqtt/                      # MQTT subscriber (sensor ingestion)
│   │   ├── services/                  # Automation & water calculation
│   │   └── tests/                     # pytest suite
│   ├── requirements.txt
│   └── Dockerfile
├── helioponic-mobile/                 # React Native (Expo) app
│   ├── App.tsx
│   ├── app.config.js                  # Reads .env → API_URL / WS_URL
│   └── src/                           # Screens, components, stores, context
├── helioponic-firmware/
│   ├── arduino_uno/helioponic_uno.ino # Relay slave
│   └── esp32/helioponic_esp32.example.ino  # Sensor master (template)
├── mosquitto/config/                  # Broker config + password init script
└── tools/                             # Simulators, seeds, diagnostics
```

---

## Step 1 — Start the Backend Stack (Docker)

The `docker-compose.yml` starts **three services** together:

| Service | Container name | Host port | Purpose |
|---------|----------------|-----------|---------|
| `mongodb` | `helioponic-mongodb` | **27018** (→27017) | NoSQL database |
| `mosquitto` | `helioponic-mosquitto` | **1883** | MQTT broker (auth: `helioponic` / `helioponic_mqtt_2024`) |
| `backend` | `helioponic-backend` | **8000** | FastAPI REST + WebSocket + MQTT subscriber |

### 1.1 Clone the repository

```bash
git clone <your-repository-url>
cd helioponic
```

### 1.2 Start everything

Make sure **Docker Desktop is running**, then:

```bash
docker compose up -d
```

First run downloads images and builds the backend image — it can take a few minutes. Subsequent starts are fast.

### 1.3 Watch the logs (optional)

```bash
docker compose logs -f backend
```

You should eventually see:

```
[INFO] Connected to MongoDB — database=helioponic
[INFO] MongoDB indexes ensured
[INFO] MQTT subscriber connected and listening
[INFO] Server starting on port 8000
```

> **Tip:** on first boot, MongoDB may still be initializing. If the backend logs a connection warning, wait ~10 seconds — it will recover.

---

## Step 2 — Verify the Backend

Open a browser (or use `curl`) and check the health endpoint:

```bash
curl http://localhost:8000/api/v1/health
```

Expected response:

```json
{"status": "ok", "service": "helioponic-backend"}
```

Useful URLs:

| URL | What it is |
|-----|-----------|
| `http://localhost:8000/api/v1/health` | Health check |
| `http://localhost:8000/docs` | Interactive Swagger UI (try every endpoint here) |
| `http://localhost:8000/redoc` | Alternative API docs |

---

## Step 3 — Run the Mobile App

### 3.1 Install dependencies

```bash
cd helioponic-mobile
npm install
```

### 3.2 Configure the backend address

The mobile app must know **where your backend runs**. Because the app runs on your **phone** (not your PC), `localhost` won't work — you need your computer's **local network IP**.

Create a `.env` file inside `helioponic-mobile/`:

```bash
# helioponic-mobile/.env
# OLD: API_URL=http://192.168.1.100:8000/api/v1
API_URL=http://192.168.10.253:8000/api/v1
# OLD: WS_URL=ws://192.168.1.100:8000/ws/pid
WS_URL=ws://192.168.10.253:8000/ws/pid
```

Replace `192.168.10.253` (old: `192.168.1.100`) with **your computer's LAN IP**. Find it with:

```bash
# Windows
ipconfig | findstr "IPv4"

# macOS / Linux
ifconfig
# or
ip a
```

> Without a `.env`, the app falls back to a hard-coded host in `app.config.js` (`192.168.10.253`, old: `192.168.100.16`), which likely won't match your network — so always create the `.env`.
>
> **Windows users:** if `cp` isn't recognized in your terminal, just create `helioponic-mobile/.env` as a new text file (no extension) with the two lines above — the contents are all that matter.

**Important prerequisites for phone testing:**
- Your phone and computer must be on the **same WiFi network**.
- Port `8000` must be reachable (usually fine on a home network; corporate networks may block it).

### 3.3 Start the app

```bash
npx expo start
```

A QR code appears in the terminal. On your phone:

- **Android:** open the **Expo Go** app → *Scan QR code*.
- **iOS:** open the **Camera** app → point at the QR code → tap the Expo Go prompt.

> **Important:** make sure your Expo Go app is the **SDK 57** build (download it from https://expo.dev/go). A newer/older Expo Go build won't run this project's SDK 57 app.

> **No phone handy?** Run `npx expo start --web` to open it in a desktop browser (Expo will prompt to install the web deps on first run), or press `a` / `i` in the Expo terminal to open an Android emulator / iOS simulator.

### 3.4 What you should see

1. **Register / Login screen** (see Step 5).
2. **Dashboard** — live sensor cards (jarak_cm, TDS, pH), pump states, water level widget.
3. **P&ID** — animated piping diagram.
4. **Analytics** — history charts (once sensor data flows).
5. **Automation** — threshold sliders synced to the ESP32/backend via MQTT.

---

## Step 4 — Simulate Sensor Data (No Hardware Needed)

You can test the whole pipeline **without any hardware** using the Python simulator. It behaves like a real ESP32: it reads physics-simulated sensors, runs the same bang-bang hysteresis automation, and publishes to MQTT every second.

### 4.1 Install simulator dependencies

```bash
cd helioponic
pip install paho-mqtt httpx
```

### 4.2 Register the simulation user (first time only)

```bash
python tools/simulate.py --register
```

This creates the test account `sim@helioponic.io` / `sim123` and device `HELIO_SIM_001` via the API.

### 4.3 Start the simulation

```bash
python tools/simulate.py
```

You'll see live output like:

```
[OK] jarak=12.3cm tds=198ppm ph=6.5 P1=1 P2=0 P3=0 P4=0 [AUTO]
```

Press `Ctrl+C` to stop.

> **Alternative (manual):** publish raw JSON straight to the broker with `mosquitto_pub` (see the firmware README for payload examples). The Python simulator is recommended because it exercises the full loop including thresholds & automation.
>
> Note: `tools/simulate.sh` is **deprecated** — use `tools/simulate.py`.

### 4.4 Watch it flow to the app

While the simulator runs, your mobile app (logged in as the sim user or any user who added device `HELIO_SIM_001`) will update **every second** via WebSocket — no refresh needed.

---

## Step 5 — Register a User & Connect Your Device

The backend uses JWT authentication. Every API call (except register/login/health) requires a token.

### From the mobile app (easiest)

1. On the **Auth** screen tap **Register**.
2. Fill in: name, email, password, and a **device ID**.
   - Using a real device? Use the ID you flashed into the ESP32 (e.g. `HELIO_001`).
   - Simulating? Use `HELIO_SIM_001`.
3. Tap **Register** — you're logged in and taken to the dashboard.

### Via API (alternative)

```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"me@example.com","password":"secret123","name":"Me","device_id":"HELIO_001","device_name":"My Unit"}'
```

### Verify your device shows up

```bash
curl http://localhost:8000/api/v1/devices -H "Authorization: Bearer <your-token>"
```

---

## Running the Backend Without Docker (Local Python)

Prefer to run the backend directly on your machine (e.g. for faster iteration)? You still need MongoDB and Mosquitto running.

**Option A — keep MongoDB & Mosquitto in Docker, run Python locally (recommended):**

```bash
# 1. Start only the DB + broker
docker compose up -d mongodb mosquitto

# 2. Backend environment
cd helioponic-backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS / Linux:
source .venv/bin/activate

pip install -r requirements.txt

# 3. Create the backend .env (copy the template, adjust for localhost)
cp ../.env.example .env
```

Edit `helioponic-backend/.env` so MongoDB and MQTT point to `localhost` (Docker service names don't resolve outside the compose network). ⚠️ The template ships with `SERVER_PORT=8080` — make sure you change it to `8000` (or the server will start on 8080 and every URL in this guide will be wrong):

```env
MONGO_URI=mongodb://localhost:27018
MONGO_DB=helioponic
MQTT_BROKER=localhost
MQTT_PORT=1883
MQTT_USERNAME=helioponic
MQTT_PASSWORD=helioponic_mqtt_2024
SERVER_PORT=8000
LOG_LEVEL=info
JWT_SECRET=change-me-in-production
JWT_EXPIRATION_HOURS=72
```

> ⚠️ Note `localhost:27018` — the compose file maps MongoDB to host port **27018** (not 27017).

Then run:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Option B — everything local:** install MongoDB and Mosquitto natively on your machine, point `MONGO_URI` to `mongodb://localhost:27017` and `MQTT_BROKER` to `localhost`, then run the same `uvicorn` command above.

---

## Hardware / Firmware Setup (ESP32 + Arduino Uno)

> Skip this section unless you're wiring up the physical system. Everything else in this guide works without it.

**Architecture:** the **ESP32** reads sensors (ultrasonic, TDS, pH), runs local pump automation, and publishes MQTT. The **Arduino Uno** is a relay slave that physically toggles the 4 pumps and reports feedback over Serial.

### Arduino Uno (relay slave)

1. Open `helioponic-firmware/arduino_uno/helioponic_uno.ino` in Arduino IDE.
2. Board: **Arduino Uno** → select the correct COM port → **Upload**.
3. No external libraries needed.

> When uploading to the Uno, disconnect its TX/RX from the ESP32 to avoid serial conflict.

### ESP32 (sensor master)

1. **Install ESP32 board support** in Arduino IDE:
   - File → Preferences → *Additional Boards Manager URLs*:
     ```
     https://raw.githubusercontent.com/espressif/arduino-esp32/gh-packages/package_esp32_index.json
     ```
   - Tools → Board → Boards Manager → search **ESP32** → Install.

2. **Install libraries** (Library Manager):
   - `PubSubClient` by Nick O'Leary
   - `ArduinoJson` by Benoit Blanchon

3. **Create your local firmware from the template** (the real file is gitignored — credentials stay local):
   ```bash
   cp helioponic-firmware/esp32/helioponic_esp32.example.ino helioponic-firmware/esp32/helioponic_esp32.ino
   ```

4. **Edit the CREDENTIALS + network section** at the top of `helioponic_esp32.ino`:
   ```cpp
   #define WIFI_SSID        "YourWiFiSSID"
   #define WIFI_PASSWORD    "YourWiFiPassword"
   #define MQTT_USER        "helioponic"
   #define MQTT_PASS        "helioponic_mqtt_2024"
   // OLD: #define MQTT_BROKER      "192.168.1.100"        // your computer's LAN IP
   #define MQTT_BROKER      "192.168.10.253"        // your computer's LAN IP
   // OLD: #define API_BASE_URL     "http://192.168.1.100:8000/api/v1"
   #define API_BASE_URL     "http://192.168.10.253:8000/api/v1"
   #define DEVICE_ID        "HELIO_001"            // must match the app registration
   ```

5. Open `helioponic_esp32.ino` → select your board (e.g. **ESP32 Dev Module**) → correct COM port → **Upload**.

**Wiring reference** (full table in `helioponic-firmware/README.md`):

| Component | ESP32 pin | | Component | Uno pin |
|-----------|-----------|-|-----------|---------|
| HC-SR04 TRIG | GPIO12 | | Relay POMPA1 | GPIO4 |
| HC-SR04 ECHO | GPIO13 | | Relay POMPA2 | GPIO5 |
| TDS sensor | GPIO4 | | Relay POMPA3 | GPIO6 |
| pH sensor | GPIO5 | | Relay POMPA4 | GPIO7 |
| Serial1 TX | GPIO17 | → | Uno RX | D0 |
| Serial1 RX | GPIO18 | ← | Uno TX | D1 |

**MQTT topics used by firmware & backend:**

| Topic | Direction | Frequency |
|-------|-----------|-----------|
| `helioponic/sensor/uplink` | ESP32 → backend | every 1s |
| `helioponic/status/uplink` | ESP32 → backend | every 30s |
| `helioponic/alarm/uplink` | ESP32 → backend | on water alarm |
| `helioponic/config/downlink` | backend → ESP32 | on threshold save |
| `helioponic/actuator/downlink` | backend → ESP32 | on pump toggle |
| `helioponic/night_mode/downlink` | backend → ESP32 | on night-mode toggle |

---

## Running Tests

The backend ships a pytest suite (auth, automation, MQTT subscriber, etc.).

```bash
# Inside the backend container
docker compose exec backend python -m pytest app/tests/ -v

# Or locally (needs the venv from the "Without Docker" section)
cd helioponic-backend
.venv\Scripts\activate      # Windows
# source .venv/bin/activate # macOS / Linux
python -m pytest app/tests/ -v
```

All tests must pass (`45 tests`). They use `mongomock-motor`, so **no live MongoDB is required** to run them.

---

## Common Commands Cheat Sheet

```bash
# ─── Backend stack ─────────────────────────────────────────────
docker compose up -d                # start everything
docker compose up -d --build backend  # rebuild backend after code changes
docker compose logs -f backend      # follow backend logs
docker compose down                 # stop (data preserved in volumes)
docker compose down -v              # stop AND delete database data ⚠️

# ─── Mobile app ────────────────────────────────────────────────
cd helioponic-mobile
npm install
npx expo start                      # QR code → Expo Go
npx expo start --web                # run in browser instead

# ─── Simulator ─────────────────────────────────────────────────
python tools/simulate.py --register # first-time user registration
python tools/simulate.py            # stream simulated sensor data

# ─── Backend locally (without Docker) ──────────────────────────
cd helioponic-backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# ─── Tests ─────────────────────────────────────────────────────
docker compose exec backend python -m pytest app/tests/ -v
```

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| `docker compose up -d` fails / port busy | Port 8000, 1883, or 27018 already in use | Find & stop the process, or change the port mapping in `docker-compose.yml` |
| `Container helioponic-mosquitto is unhealthy` | Healthcheck timed out waiting for a `$SYS` topic (Mosquitto publishes `$SYS` every 10s by default; older compose used `-W 3`) | Pull the latest `docker-compose.yml` (healthcheck now waits `-W 15`), then `docker compose up -d` again. If it still fails, check `docker compose logs mosquitto` |
| Backend logs: MongoDB connection refused | MongoDB still starting on first boot | Wait ~10s; it auto-recovers |
| Backend logs: MQTT not available | Broker still starting | `docker compose logs -f mosquitto`; wait then restart backend |
| Mobile: `Network request failed` | `API_URL` in `.env` points to `localhost` or wrong IP | Set your computer's **LAN IP** (Step 3.2) |
| Mobile: WebSocket won't connect | `WS_URL` wrong, or firewall blocks 8000 | Verify `ws://<LAN_IP>:8000/ws/pid` |
| Expo Go can't find project | Phone and PC on different networks | Connect both to the **same WiFi** |
| Blank screen after login | Metro cache stale | `npx expo start --clear` |
| No data / dashboard static | No MQTT data flowing | Run `python tools/simulate.py` or check the ESP32 is publishing |
| Simulator: login failed | Sim user not registered yet | Run `python tools/simulate.py --register` once |
| `mosquitto: not found` | Mosquitto clients not on PATH | Use the Docker container: `docker compose exec mosquitto mosquitto_pub ...` |
| Backend code changes not applied | Container uses the mounted `app/` volume with `--reload` | Save the file — uvicorn auto-reloads; no rebuild needed |
| Test fails | Missing test deps | `pip install -r requirements.txt` |

---

## Quick Start (TL;DR)

```bash
# 1. Start backend stack
docker compose up -d

# 2. Verify
curl http://localhost:8000/api/v1/health

# 3. Mobile app — in a new terminal
cd helioponic-mobile
npm install
# create .env with API_URL=http://<YOUR_LAN_IP>:8000/api/v1 and WS_URL
npx expo start

# 4. Simulate data — in another terminal
pip install paho-mqtt httpx
python tools/simulate.py --register
python tools/simulate.py

# 5. Register & log in inside the mobile app → watch live data
```

---

*For deeper reference: firmware details & MQTT payloads → `helioponic-firmware/README.md` · mobile details → `helioponic-mobile/README.md`.*
