import bcrypt from 'bcryptjs'
import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user','admin'],
        default: 'user'
    },
    createdAt: {
        type:Date,
        default: Date.now
    }
})

UserSchema.pre('save', async function () {
    if (!this.isModified('password')) return 
    try {
        const salt = await bcrypt.genSalt(10)
        this.password = bcrypt.hash(this.password, salt)
    } catch(err) {
        throw(err)
    }
})

UserSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password)
}

const User = mongoose.model('User', UserSchema)
export default User