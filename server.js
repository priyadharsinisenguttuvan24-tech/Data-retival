const express = require('express');
const app = express();

app.use(express.static("views"));
app.use('/api/students', require('./routes/students'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/views/dashboard.html');
});

app.listen(4000, () => {
    console.log("Dashboard running at http://localhost:4000");
});