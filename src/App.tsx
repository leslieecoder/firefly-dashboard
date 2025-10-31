import { useEffect, useState } from "react";
import {
  mqttMessages$,
  connectMQTT,
  disconnectMQTT,
  connectionStatus$,
} from "./services/mqttService";
import type { MQTTMessage } from "./services/mqttService";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FaChartLine, FaCamera, FaMapMarkedAlt } from "react-icons/fa";
import "./App.css";

interface ChartData {
  time: string;
  value: number;
}

interface PositionData {
  lat?: number;
  lon?: number;
}

function App() {
  const [data, setData] = useState<ChartData[]>([]);
  const [position, setPosition] = useState<PositionData>({});
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    connectMQTT();

    const msgSubscription = mqttMessages$.subscribe((msg: MQTTMessage) => {
      console.log("📩 Received:", msg);
      if (msg.topic.includes('telemetry/acon')) {
        setData((prev) => [
          ...prev.slice(-19),
          { time: new Date().toLocaleTimeString(), value: msg.data.value },
        ]);
      } else if (msg.topic.includes('localization/position')) {
        setPosition({ lat: msg.data.lat, lon: msg.data.lon });
      }
    });

    const connSubscription = connectionStatus$.subscribe(setConnected);

    return () => {
      msgSubscription.unsubscribe();
      connSubscription.unsubscribe();
      disconnectMQTT();
    };
  }, []);

  return (
    <div className="dashboard">
      <div className="header">
        <h1 className="title">Realtime MQTT Dashboard</h1>
        <p className="subtitle">FireFly - Live Data Monitoring</p>
      </div>

      <div className="status-container">
        <div className={`status-card ${connected ? 'status-connected' : 'status-disconnected'}`}>
          <span className="status-indicator"></span>
          <div>
            <div className="status-text">
              {connected ? 'Connected' : 'Disconnected'}
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--secondary-color)' }}>
              MQTT Broker
            </div>
          </div>
        </div>

        <div className="status-card">
          <FaChartLine
              style={{ fontSize: "1.2rem", color: "var(--primary-color)" }}
              aria-hidden
            />
          <div>
            <div className="status-text">
              {data.length ? data[data.length - 1].value.toFixed(2) : '--'}
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--secondary-color)' }}>
              Latest Value
            </div>
          </div>
        </div>
      </div>

      <div className="grid">
        <div className="chart-card">
         
          <h2 className="chart-title"> <FaChartLine
              style={{ fontSize: "1.2rem", color: "var(--primary-color)" }}
              aria-hidden
            /> Telemetry Data Stream</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis
                dataKey="time"
                stroke="var(--text-color)"
                fontSize={12}
                tick={{ fill: 'var(--secondary-color)' }}
              />
              <YAxis
                stroke="var(--text-color)"
                fontSize={12}
                tick={{ fill: 'var(--secondary-color)' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card-bg)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  color: 'var(--text-color)'
                }}
                labelStyle={{ color: 'var(--primary-color)' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--primary-color)"
                strokeWidth={3}
                dot={{ fill: 'var(--primary-color)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: 'var(--primary-color)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="sidebar">
          <div className="card">
            <div className="card-icon"><FaCamera style={{ fontSize: "4rem", color: "var(--primary-color)" }} aria-hidden /></div>
            <h3 className="card-title">Camera Feed</h3>
            <div className="card-content">
              <div className="loading">Live camera feed would display here</div>
            </div>
          </div>

          <div className="card">
            <div className="card-icon"><FaMapMarkedAlt style={{ fontSize: "4rem", color: "var(--primary-color)" }} aria-hidden /></div>
            <h3 className="card-title">Position Tracking</h3>
            <div className="card-content">
              {position.lat !== undefined && position.lon !== undefined ? (
                <div className="position-data">
                  <div>📍 Current Location</div>
                  <div>Latitude: {position.lat.toFixed(6)}</div>
                  <div>Longitude: {position.lon.toFixed(6)}</div>
                </div>
              ) : (
                <div className="loading">Waiting for GPS data...</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
