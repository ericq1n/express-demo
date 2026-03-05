import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import 'dotenv/config';

const app = express();
app.use(cors());
const port = process.env.PORT || 3306;

// DB connection initialization
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
});

db.connect(err => {
    if (err) console.error('Error connecting to RDS:', err);
    else console.log('Connected to Amazon RDS MySQL');
});

//middleware functions
app.use(express.json());
app.use((req, res, next) => {
console.log(`${req.method} request made at ${req.url} -- Body: ${JSON.stringify(req.body)} `);
next();
});

//default get route
// Define a route to fetch data from the database
app.get('/employees', (req, res) => {
  db.query('SELECT * FROM employees;', (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      res.status(500).send('Error executing query');
      return;
    }
    res.json(results);
  });
});


//error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});
//default route
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});


app.listen(port, () => {
console.log(`Server is running on http://localhost:${port}`);
});

export default app;