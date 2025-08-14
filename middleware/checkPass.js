function checkPass(req,res,next) {
    const {password} = req.body;
    if (!password || typeof password !== 'string') {
        return res.status(400).json({error : 'Password is required'})
    }
    if (password.length < 6) {
        return res.status(400).json({error : 'Password is must be minimum 6 characters'})
    }
    next()
}

module.exports = checkPass