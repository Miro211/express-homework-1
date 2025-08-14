fetch('http://localhost:3000/register', {
    method : "POST",
    headers : {
        "content-type" : "application/json"
    },
    body : JSON.stringify({
        email : "test@mail.com",
        password : "123456"
    })
}).then(res => res.json())
  .then(data => console.log('response', data))
  .catch(err => console.log(err))

fetch('http://localhost:3000/login', {
    method : "POST",
    headers : {
        "content-type" : "application/json"
    },
    body : JSON.stringify({
        email : "test@mail.com",
        password : "123456"
    })
}).then(res => res.json())
  .then(data => console.log('login response', data))
  .catch(err => console.log(err))