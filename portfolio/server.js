const express = require('express');
const path = require('path');
require('dotenv').config();

const contactRoute = require('./routes/contact');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Single page route
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'index.html')));
app.use('/contact', contactRoute);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));