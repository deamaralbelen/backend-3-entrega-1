import UserModel from '../models/User.js';
import PetModel from '../models/Pet.js';
import { generateMockUsers } from './mockingService.js';
import { generateMockPets } from './petsService.js';

export async function insertMockData(users = 0, pets = 0) {
    const generatedUsers = generateMockUsers(users);
    const generatedPets = generateMockPets(pets);

    const insertedUsers = await UserModel.insertMany(generatedUsers);
    const insertedPets = await PetModel.insertMany(generatedPets);

    return { insertedUsers, insertedPets };
}