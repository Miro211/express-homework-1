const express = require('express')
const path = require('path')
const fs = require('fs');
const app = express()
app.get('/', (req,res) => {
    res.set({
        "Cache-Control" : "no-store"
    })
    res.status(200)
    res.sendFile(path.join(__dirname, 'pages', 'home.html'))
});
app.get('/about', (req,res) => {
    res.set({
        "Cache-Control" : "no-store"
    })
    res.status(200)
    res.sendFile(path.join(__dirname, 'pages', 'about.html'))
});
app.get('/api/users', (req,res) => {
    res.set({
        "Cache-Control" : "no-store"
    })
    res.status(200)
    res.sendFile(path.join(__dirname, 'db', 'users.json'))
});
app.get('/api/users/:id', (req,res) => {
    res.set({
        "Cache-Control" : "no-store"
    })
    const userPath = path.join(__dirname, 'db', 'users.json')
    fs.readFile(userPath, 'utf-8', (err,data) => {
        if (err) {
            console.log('error');
        }
    const users = JSON.parse(data);
    const user= users.find(u => u.id === req.params.id)
    res.status(200).json(user)
})
    
});
app.listen(3000)