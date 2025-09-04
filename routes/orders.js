const express = require('express');
const cors = require('cors');
const ordersRouter = require('./routes/orders'); // 👈 path depends on your structure

const app = express();

app.use(cors());
app.use(express.json()); // 👈 needed for parsing JSON body

// Mount orders routes
app.use('/api/orders', ordersRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Food Delivery Backend running on port ${PORT}`);
  console.log(`📡 API Base URL: http://localhost:${PORT}/api`);
});
