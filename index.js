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

app.set('view engine', 'pug');


// res.render decides page used
app.get('/', function(req, res) {
    res.render("index.html");

    // Do a console log here when a function is ran on the page
});


//Show the queue for the playlist
app.get("/queue", (req, res) => {
    //async way to read json file
    fs.readFile('queue.json', function(err, data){
        if(err)throw err;
        else{
            // Display the file data
            //console.log(JSON.parse(data));
            queue = JSON.parse(data);
            res.render("queue", queue);  
        }
    });
});

app.post('/submit', (req, res) => {
    // console.log(req.body)
    // console.log('Song: ' + req.body.Song);
    const queue = require("./queue.json");

    // Get the most recent id in the current queue
    var id = queue.length-1;

    let song =
    {
        "id": id+1,
        "song_name": req.body.Song
    };

    queue.push(song);

    fs.writeFile("queue.json", JSON.stringify(queue), err =>{
        if(err)throw err;
        // Some valid statment
     });
    // Might be uneeded
    res.redirect('/');
});

const PORT = process.env.PORT || 8080;

// Listen on a port
app.listen(PORT, function() {
    console.log(`app running on port ${PORT}`);
});