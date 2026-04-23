const express = require('express');
const app = express();

app.use(express.json()); // important for POST/PUT

// Root route (keep it)
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// GET users
app.get('/users', (req, res) => {
    res.json({ message: 'Fetched users' });
});

// POST user
app.post('/users', (req, res) => {
    res.json({ message: 'User created', data: req.body });
});

// PUT user
app.put('/users/:id', (req, res) => {
    res.json({ message: `User ${req.params.id} updated` });
});

// DELETE user
app.delete('/users/:id', (req, res) => {
    res.json({ message: `User ${req.params.id} deleted` });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});