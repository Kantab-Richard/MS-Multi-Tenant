
const express = require('express');
const cors = require('cors');
const { Sequelize } = require('sequelize');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const sequelize = new Sequelize('school_management', 'root', 'password', {
  host: 'localhost',
  dialect: 'mysql'
});

sequelize.authenticate()
  .then(() => {
    console.log('Connection has been established successfully.');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
