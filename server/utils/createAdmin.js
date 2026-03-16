import User from "../models/User.js";

export async function createAdmin() {
    try {
        const adminExists = await User.findOne({role: 'admin'})
        if(!adminExists) {
            const admin = new User ({
                username: 'admin',
                password: '12345',
                role: 'admin'
            })
            await admin.save()
            console.log('Initial admin created: admin/ 12345')
        }
    } catch(error) {
        console.error("Error in createAdmin", error)
    }
} 