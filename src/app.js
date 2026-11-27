const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Broadcast Server is running');
});


module.exports = app;