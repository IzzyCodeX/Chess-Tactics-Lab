const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Chess Tactics Lab API is running!!!!!');
});



app.listen(PORT, () => {
    console.log(`Server running on https://localhost:${PORT}`);
});