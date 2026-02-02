const http = require("http");

const express = require("express");
const app = express();
app.get('/', (req, res) => {
    return res.send("Hello from Homepage");

})
app.get('/about', (req, res) => {
    return res.send("Hello from the about page\n Welcome back " + req.query.name);
})

// const mysever = http.createServer(app);
app.listen(8000, '0.0.0.0', () => {
    console.log("Server started");
})