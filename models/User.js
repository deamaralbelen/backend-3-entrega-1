import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    nombre: String,
    email: String,
    password: String,
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    pets: { type: Array, default: [] }
});

const UserModel = mongoose.model('User', userSchema);
export default UserModel;