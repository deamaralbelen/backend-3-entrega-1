import { Router } from 'express';
import { generateMockUsers } from '../services/mockingService.js';
import { insertMockData } from '../services/dataGenerator.js';
import { getMockingPets } from '../services/petsService.js';

const router = Router();

/**
 * @swagger
 * /mockingpets:
 *   get:
 *     summary: Obtener mascotas de prueba
 *     responses:
 *       200:
 *         description: Lista de mascotas de prueba
 */
router.get('/mockingpets', getMockingPets);

/**
 * @swagger
 * /mockingusers:
 *   get:
 *     summary: Obtener usuarios de prueba
 *     parameters:
 *       - in: query
 *         name: cantidad
 *         schema:
 *           type: integer
 *         description: Cantidad de usuarios a generar
 *     responses:
 *       200:
 *         description: Lista de usuarios de prueba
 */
router.get('/mockingusers', (req, res) => {
    const cantidad = parseInt(req.query.cantidad) || 50;
    const users = generateMockUsers(cantidad);
    res.json(users);
});

/**
 * @swagger
 * /generateData:
 *   post:
 *     summary: Generar datos de usuarios y mascotas
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               users:
 *                 type: integer
 *               pets:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Datos generados correctamente
 */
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