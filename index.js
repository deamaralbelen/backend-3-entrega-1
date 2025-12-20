import express from 'express';
import mongoose from 'mongoose';
import mocksRouter from './routers/mocks.router.js';
import dotenv from 'dotenv';
import { swaggerUi, specs } from './swagger.js';

dotenv.config(); // Carga las variables de entorno

const app = express();
app.use(express.json());

// Variables de entorno
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mocksDB';
const PORT = process.env.PORT || 3000;

// Conectar MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(err => console.log('Error al conectar MongoDB:', err));

// Integrar Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Usar router
app.use('/api/mocks', mocksRouter);

// Puerto
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));