require('dotenv').config();
const express = require('express');
const app = express();

// --- Import Route Modules ---
const produitsRoutes = require('./routes/produitsRoutes');
const usersRoutes = require('./routes/usersRoutes'); 

// --- Import Middleware ---
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

// --- Global Middleware ---
app.use(express.json()); 
app.use(logger);         

app.use('/api/produits', produitsRoutes);

app.use('/api/users', usersRoutes); 

app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`🚀 Serveur sur http://localhost:${port}`));