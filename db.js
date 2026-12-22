
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

async function connectToDatabase() {
  await client.connect();

  console.log('Connected to MongoDB');

  return client.db('secondChanceDB');
}

module.exports = { connectToDatabase, client };
