# FireFly MQTT Dashboard

A React dashboard for the FireFly Automatix coding challenge that shows real-time MQTT data. Built with modern web technologies.

![Preview](./public/screenshot.png)

## What it does

This dashboard connects to an MQTT broker and displays:
- Real-time telemetry data in a chart
- GPS position coordinates
- Connection status

## Tech Stack

- React 18 + TypeScript
- RxJS for data streaming
- Recharts for charts
- CSS Grid/Flexbox for layout
- Vite for development

## Installation

```bash
git clone <your-repo-url>
cd firefly-dashboard
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Usage

The dashboard shows three main sections:
- Connection status and latest values
- Live chart of telemetry data
- GPS coordinates

## Important: Mock Data

This demo uses fake data because MQTT libraries don't work well in browsers. The real app would connect to:
- Host:
- Port: 8084
- Username: 
- Topics: dt/blackdesert/amp-l100/s2/telemetry/acon and dt/blackdesert/amp-l100/s2/localization/position

The mock data shows realistic patterns to demonstrate how the real dashboard would work.

## Code Structure

```
src/
├── App.tsx          # Main dashboard
├── App.css          # Styles
├── services/
│   └── mqttService.ts # Data handling (currently mock)
└── main.tsx         # App entry
```

## Why Mock Data?

MQTT client libraries use Node.js code that doesn't work in browsers. For this demo, I created fake data that behaves like real MQTT streams. In production, you'd need a server proxy or different setup to connect to the actual MQTT broker.

## For Production

To connect to real MQTT, you'd need server-side proxy since MQTT libraries don't work in browsers. The code has the credentials and topics ready.

## Build

```bash
npm run build
```

This was built for the FireFly Automatix coding challenge to show real-time data visualization with React and RxJS.
