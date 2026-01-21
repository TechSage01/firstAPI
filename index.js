const express = require('express');
const states = require('./states');
const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
    res.send("States and Capitals API is running")
})

// This Endpoint is to return all states and their capitals
app.get('/states', (req, res) => {
    res.json(states);
})
// This endpoint is to return a specific name 
app.get('/states/:name', (req, res) => {
    const stateName = req.params.name.toLowerCase();
    
    const state = states.find(s => s.state.toLowerCase() === stateName);

    if (!state) {
        return res.status(404).json({ error: "State not found" });
    }
    res.json(state);
})

app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        
})
