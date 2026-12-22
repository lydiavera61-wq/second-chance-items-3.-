
const app = require('./app');
const natural = require('natural');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Second Chance Items server running on port ${PORT}`);
  console.log('Natural language processing package loaded:', !!natural);
});
