const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const app = express();

app.get('/home', (req, res) => {
  res.json({ message: 'Welcome to the Home Page' });
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running at http://localhost:${process.env.PORT}`);
});
