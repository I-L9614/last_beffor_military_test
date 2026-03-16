import User from "../models/User.js";
import bcrypt from "bcryptjs";

export async function createUser({username,password,role}) {
    const axistUser = await User.findOne({username})
    if(axistUser) throw new Error("user with that name allready exists")
    const passwordHash = await bcrypt.hash(password, 10)
    const user = new User({
        username: username,
        password: passwordHash,
        role: role
    })
    await user.save()
}