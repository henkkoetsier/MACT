const express = require('express');
const WebSocket = require('ws');
const { generateMouseEventsForChallenge } = require('./mouseSimulator');

const app = express();
const server = app.listen(4000, () => {
  console.log('FunCaptcha Bio Generator running on http://localhost:4000');
});

const wss = new WebSocket.Server({ server });

app.use(express.json());

process.on('uncaughtException', e => console.error('CRASH:', e));
process.on('unhandledRejection', e => console.error('REJECT:', e));

app.post('/generate-bio', (req, res) => {
    try {
      const data = req.body;
      const result = generateMouseEventsForChallenge({
        ...data,
        isWaveOne: data.isWaveOne !== false   // default true for wave 1
      });
  
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

// Example test route
app.get('/test', (req, res) => {
  const result = generateMouseEventsForChallenge({
    answerIndex: 3,
    iframeWidth: 420,
    iframeHeight: 280,
    startBtnBBox: { x: 80, y: 120, w: 90, h: 45 },
    leftArrowBBox: { x: 140, y: 190, w: 50, h: 50 },
    rightArrowBBox: { x: 260, y: 190, w: 50, h: 50 },
    submitBtnBBox: { x: 180, y: 240, w: 110, h: 48 }
  });

  res.json(result);
});

wss.on('connection', ws => {
  console.log('WebSocket client connected');
  ws.on('message', msg => {
    try {
      const data = JSON.parse(msg);
      if (data.action === 'generate') {
        const result = generateMouseEventsForChallenge(data.params || {});
        ws.send(JSON.stringify({ type: 'bio', ...result }));
      }
    } catch (e) {}
  });
});

console.log('Endpoints: POST /generate-bio  |  GET /test');