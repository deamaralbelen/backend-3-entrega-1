import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
    nombre: String,
    tipo: String,
    edad: Number
});

const PetModel = mongoose.model('Pet', petSchema);
export default PetModel;