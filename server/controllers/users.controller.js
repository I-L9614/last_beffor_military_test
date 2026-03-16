import { createUser as createUserService } from "../services/users.service.js";

export async function createUser(req,res){
    const { username, password, role } = req.body
    if (!username || !password ||!role) {
        return res.status(401).json({
            message: "username, password and role are required"
        })
    }
    const user = await createUserService({
        username,
        password,
        role
    })
    res.status(201).json({
        message: 'user created successfuly'
    })
}