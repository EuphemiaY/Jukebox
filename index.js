const express = require('express');
const path = require('path');
const fs = require('fs');
const bodyParser = require('body-parser');

// Init express
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
// serve static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

app.engine('html', require('ejs').renderFile);
app.set('view engine', 'ejs');


// res.render decides page used
app.get('/', function(req, res) {
    res.render("index.html");

    // Do a console log here when a function is ran on the page
});

app.post('/submit', (req, res) => {
    // console.log(req.body)
    console.log('Song: ' + req.body.Song);
    res.redirect('/');
});

const PORT = process.env.PORT || 8080;

// Listen on a port
app.listen(PORT, function() {
    console.log(`app running on port ${PORT}`);
});