import bcrypt from 'bcrypt';
import { faker } from '@faker-js/faker';

export function generateMockUsers(cantidad = 50) {
    const users = [];
    for (let i = 0; i < cantidad; i++) {
        const passwordHash = bcrypt.hashSync('coder123', 10);
        const role = Math.random() > 0.5 ? 'user' : 'admin';

        users.push({
            _id: faker.database.mongodbObjectId(),
            nombre: faker.person.firstName(),
            email: faker.internet.email(),
            password: passwordHash,
            role,
            pets: []
        });
    }
    return users;
}