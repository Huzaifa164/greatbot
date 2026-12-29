import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, maxlength: 100 },
    name: { type: String, required: true, unique: true, trim: true, maxlength: 200, lowercase: true },
    passwordHash: { type: String, required: true }
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);