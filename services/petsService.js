import { faker } from '@faker-js/faker';

export function generateMockPets(cantidad = 50) {
    const pets = [];
    for (let i = 0; i < cantidad; i++) {
        pets.push({
            _id: faker.database.mongodbObjectId(),
            nombre: faker.animal.cat(), 
            tipo: faker.animal.type(),
            edad: faker.number.int({ min: 1, max: 15 })
        });
    }
    return pets;
}

export function getMockingPets(req, res) {
    const cantidad = parseInt(req.query.cantidad) || 50;
    const pets = generateMockPets(cantidad);
    res.json(pets);
}