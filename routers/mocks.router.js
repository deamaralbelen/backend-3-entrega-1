import { Router } from 'express';
import { generateMockUsers } from '../services/mockingService.js';
import { insertMockData } from '../services/dataGenerator.js';
import { getMockingPets } from '../services/petsService.js';

const router = Router();

// Endpoint /mockingpets
router.get('/mockingpets', getMockingPets);

// Endpoint GET /mockingusers
router.get('/mockingusers', (req, res) => {
    const cantidad = parseInt(req.query.cantidad) || 50;
    const users = generateMockUsers(cantidad);
    res.json(users);
});

// Endpoint POST /generateData
router.post('/generateData', async (req, res) => {
    const { users = 0, pets = 0 } = req.body;
    try {
        const result = await insertMockData(users, pets);
        res.json({ message: 'Datos generados correctamente', result });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;