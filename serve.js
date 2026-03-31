const express = require('express');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));

const profile = require('./profile.json');

app.get('/', (req, res) => {
    res.render('index', { profile: profile });
});

app.listen(PORT, () => {
  console.log('Server is running on port: ' + PORT);
});