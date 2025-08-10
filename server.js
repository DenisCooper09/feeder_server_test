import express from 'express';
import mqtt from 'mqtt';
import cors from 'cors';

const app = express();

app.use(express.json());

app.use(cors({
    origin: 'https://static-web-test-8lcp.onrender.com'
}));

const mqtt_client = mqtt.connect('mqtts://p1fcce01.ala.eu-central-1.emqxsl.com:8883', {
    username: 'test',
    password: 'KvassNeDlyaWas_1991',
});

mqtt_client.on('connect', () => console.log('MQTT connected'));
mqtt_client.on('error', (err) => console.error('MQTT error:', err));

app.post('/api/feed', (req, res) => {
    if (!mqtt_client.connected) {
        return res.status(503).json({ status: 'error', message: 'MQTT not connected' });
    }
    mqtt_client.publish('feeder/cmd', 'feed', (err) => {
        if (err) {
            return res.status(500).json({ status: 'error', message: 'Publish failed' });
        }
        res.json({ status: 'ok' });
    });
});

app.listen(8080, () => console.log('Express listening on port 8080'));
