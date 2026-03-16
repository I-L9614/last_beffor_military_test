import User from "../models/User.js"
import jwt from 'jsonwebtoken'

export async function login(req,res) {
    const { username, password } = req.body
    try {
        const user = await User.findOne({username})
        if (!user) return res.status(400).json({message: 'user not found'})
            
        const isMatch = await user.comparePassword(password)
        if(!isMatch) return res.status(400).json({message: "wrong password"})

        const token = jwt.sign(
            {id: user._id, role: user,role},
            process.env.JWT_SECRET,
            {expiredIn: '10h'}
        )
        res.json({
            token,
            user: {id: user._id, username: user.username, role: user.role}
        })
    } catch(error){
        res.status(500).send('server error')
    }
}