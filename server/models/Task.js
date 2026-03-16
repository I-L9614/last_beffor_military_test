import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const TaskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    deadline: {
        type: Date,
        required: true
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'overdue'],
        default: 'pending'
    },
    timeLimit: {
        type: Number,
        required: true
    }
}, {timestamps: true})

const Task = mongoose.model('Task', TaskSchema)

export default Task