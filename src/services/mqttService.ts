import { Subject, interval } from 'rxjs';

export interface MQTTMessage {
  topic: string;
  data: any; 
}

export const mqttMessages$ = new Subject<MQTTMessage>();
export const connectionStatus$ = new Subject<boolean>();

let mockInterval: any = null;

export const connectMQTT = () => {
  console.log('Connecting to MQTT broker (mock mode)');

  // Simulate connection delay
  setTimeout(() => {
    console.log('Connected to MQTT broker');
    connectionStatus$.next(true);

    // Start generating mock data
    mockInterval = interval(2000).subscribe(() => {
      // Generate random telemetry data
      const telemetryValue = 50 + Math.random() * 20; // Random value between 50-70
      const telemetryMessage: MQTTMessage = {
        topic: 'dt/blackdesert/amp-l100/s2/telemetry/acon',
        data: { value: telemetryValue }
      };
      mqttMessages$.next(telemetryMessage);

      // Generate mock position data occasionally
      if (Math.random() > 0.7) { 
        const positionMessage: MQTTMessage = {
          topic: 'dt/blackdesert/amp-l100/s2/localization/position',
          data: {
            lat: 37.7749 + (Math.random() - 0.5) * 0.01, 
            lon: -122.4194 + (Math.random() - 0.5) * 0.01
          }
        };
        mqttMessages$.next(positionMessage);
      }
    });
  }, 1000);
};

export const disconnectMQTT = () => {
  if (mockInterval) {
    mockInterval.unsubscribe();
    mockInterval = null;
  }
  connectionStatus$.next(false);
  console.log('Disconnected from MQTT broker');
};
