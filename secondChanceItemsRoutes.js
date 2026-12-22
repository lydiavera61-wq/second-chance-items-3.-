
const express = require('express');
const multer = require('multer');
const { connectToDatabase } = require('./db');
const { ObjectId } = require('mongodb');

const router = express.Router();

const upload = multer({ dest: 'uploads/' });

// Get all items
router.get('/items', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const items = await db.collection('items').find({}).toArray();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get one item by ID
router.get('/items/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const item = await db.collection('items').findOne({
      _id: new ObjectId(req.params.id)
    });

    if (!item) return res.status(404).json({ message: 'Item not found' });

    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload a new item
router.post('/items', upload.single('file'), async (req, res) => {
  try {
    const db = await connectToDatabase();

    const item = {
      name: req.body.name,
      category: req.body.category,
      description: req.body.description,
      file: req.file ? req.file.filename : null
    };

    const result = await db.collection('items').insertOne(item);

    res.status(201).json({
      message: 'Item uploaded successfully',
      insertedId: result.insertedId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete an item
router.delete('/items/:id', async (req, res) => {
  try {
    const db = await connectToDatabase();

    const result = await db.collection('items').deleteOne({
      _id: new ObjectId(req.params.id)
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
