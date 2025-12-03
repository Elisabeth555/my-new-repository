const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from pages directory
app.use(express.static(path.join(__dirname, 'pages')));

app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'pages', 'home.html'));
});

app.get('/home', (req, res) => {
	res.sendFile(path.join(__dirname, 'pages', 'home.html'));
});

app.get('/about', (req, res) => {
	res.sendFile(path.join(__dirname, 'pages', 'about.html'));
});

app.get('/contact', (req, res) => {
	res.sendFile(path.join(__dirname, 'pages', 'contact.html'));
});

app.get('/login', (req, res) => {
	res.sendFile(path.join(__dirname, 'pages', 'login.html'));
});

app.get('/signup', (req, res) => {
	res.sendFile(path.join(__dirname, 'pages', 'signup.html'));
});

// Handle 404 - serve home page
app.use((req, res) => {
	res.sendFile(path.join(__dirname, 'pages', 'home.html'));
});

app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app;
