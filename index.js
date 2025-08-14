const express = require('express')
const path = require('path')
const fs = require('fs');
const checkEmail = require('./middleware/checkEmail');
const checkPass = require('./middleware/checkPass');
const app = express()
app.use(express.json())
app.get('/', (req, res) => {
    res.set({
        "Cache-Control": "no-store"
    })
    res.status(200)
    res.sendFile(path.join(__dirname, 'pages', 'home.html'))
});
app.get('/about', (req, res) => {
    res.set({
        "Cache-Control": "no-store"
    })
    res.status(200)
    res.sendFile(path.join(__dirname, 'pages', 'about.html'))
});
app.get('/api/users', (req, res) => {
    res.set({
        "Cache-Control": "no-store"
    })
    res.status(200)
    res.sendFile(path.join(__dirname, 'db', 'users.json'))
});
app.get('/api/users/:id', (req, res) => {
    res.set({
        "Cache-Control": "no-store"
    })
    const userPath = path.join(__dirname, 'db', 'users.json')
    fs.readFile(userPath, 'utf-8', (err, data) => {
        if (err) {
            console.log('error');
        }
        const users = JSON.parse(data);
        const user = users.find(u => u.id === req.params.id)
        res.status(200).json(user)
    })
})
function regUser(req, res) {
    const { email, password } = req.body

    res.json({ message: 'User is registered!' })
}
app.post('/register', checkEmail, checkPass, regUser, (req, res) => {
    res.status(200).json({ hello: 'hi' })

})
app.listen(3000)