
const express = require('express');
const secondChanceItemsRoutes = require('./secondChanceItemsRoutes');
const searchRoutes = require('./searchRoutes');
const authRoutes = require('./authRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <h1>Second Chance Items</h1>
    <p>Discover, share and give pre-loved items a second chance.</p>
    <a href="/api/secondchance/items">View Items</a>
  `);
});

app.use('/api/secondchance', secondChanceItemsRoutes);

app.use('/api/secondchance/search', searchRoutes);

app.use('/api/secondchance/auth', authRoutes);

module.exports = app;
