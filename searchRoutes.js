
const express = require('express');
const { connectToDatabase } = require('./db');

const router = express.Router();

// Search and filter items
router.get('/', async (req, res) => {
  try {
    const db = await connectToDatabase();

    const { category, q } = req.query;

    const filter = {};

    if (category) {
      filter.category = {
        $regex: category,
        $options: 'i'
      };
    }

    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    const items = await db.collection('items')
      .find(filter)
      .toArray();

    res.json(items);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
