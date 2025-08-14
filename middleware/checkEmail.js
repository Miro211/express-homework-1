function checkEmail(req,res,next){
    const {email} = req.body
    if (!email || typeof email !== 'string') {
        return res.status(400).json({error : 'Email is required'})
    }
    if (!email.includes('@') || !email.includes('.')) {
        return res.status(400).json({error : 'Incorrect Email'})
    }
    if (email.startsWith('@') || email.endsWith('@')) {
       return res.status(400).json({error : 'Incorrect Email'}) 
    }
    next()
}
module.exports = checkEmail;