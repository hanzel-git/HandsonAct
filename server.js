<<<<<<< HEAD
require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/db');

 const apiRoutes = require('./src/routes/apiRoutes');

const app = express();
connectDB();


app.use(express.json());
app.use(process.env.BASE_URI, apiRoutes);
app.use(express.urlencoded({ extended: true}));

const PORT = process.env.PORT || 3000;

const BASE_URI = process.env.BASE_URI || '/api/v1';
 

 


app.listen(PORT, ()=> {
    console.log(`Server running on port ${PORT}`);
    console.log(`Base URI: http://localhost:${PORT}${BASE_URI}`);
=======
require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
const BASE_URI = process.env.BASE_URI || '/api/v1';
const apiRoutes = require('./src/routes/apiRoutes')
app.use(BASE_URI, apiRoutes);

app.listen(PORT, ()=> {
    console.log(`Server running on ${PORT}`);
    console.log(`Base URI: http://localhost:${PORT} ${BASE_URI}`);
>>>>>>> e63ea484b1ea5a6e363a6832031bc63777d66eaa
});