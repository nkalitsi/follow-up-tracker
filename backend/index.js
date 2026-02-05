const express = require('express')
const cors = require('cors');
const app = express()
const router = require('./routes/interactions.js');

app.use(cors());
app.use(express.json());
app.use('/interactions', router);

app.get('/', (req, res) => {
    res.send('Server is running!')
})


app.listen(3000)
