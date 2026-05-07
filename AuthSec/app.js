const express = require('express');
const mongoose = require('mongoose');
const UserRoute = require('./routes/routes');
const app = express();
app.use(express.json());

app.listen(5000, () =>
    console.log('Server is running on port 5000')
);
mongoose.connect('mongodb://localhost:27017/mernDB')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => { 
        console.error('Could not connect to MongoDB', err);
    process.exit();
    });

app.get('/health', (req, res) => {
    res.status(200).json({ message: 'Server is healthy' });
});


app.use('/', UserRoute);

