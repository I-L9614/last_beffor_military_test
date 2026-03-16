import jwt from 'jsonwebtoken'

export const auth = (req,res,next) => {
    const token = req.header('x-auth-token')
    if (!token) {
        return res.status(401).json({
            message: "no token no access"
        })
    }
    try {
        const decoded = jwt.verify(token.process.JWT_SECRET)
        req.user = decoded
        next()
    } catch(error) {
        res.status(401).json({message: "token expired"})
    }
}

export const adminOnly = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({message: 'access danied: only mannegers'})
    }
    next()
}