const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
global.User = require('./api/models/userModel');
const authRoutes = require('./api/routes/authRoutes');
global.Vocab = require('./api/models/vocabModel');
const vocabRoutes = require('./api/routes/vocabRoutes');

mongoose.Promise = global.Promise;
mongoose.connect('mongodb+srv://annvgcs230205_db_user:0903908405A%40n@an.tjtpxxi.mongodb.net/?appName=an', 
    {useNewUrlParser: true,}
);
const port = process.env.PORT || 3000;
const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use('/api/auth', authRoutes);

Router(app);
function Router(app) {
    vocabRoutes(app);
}
app.listen(port);
app.use((req, res) => {
    res.status(404).send({ url: `${req.originalUrl} not found` });
});
console.log(`Server started on port ${port}`);