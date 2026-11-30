const express=require('express');

const app = express();
const PORT = 5000;

//Route 1: Home
app.get('/',(req, res) => {
  res.send('Welcome to My Node.js Server!');
});

//Route 2: About
app.get('/about',(req, res) => {
  res.send('This is My Practical-08 - Node.js and Express');
});

//Route 3: Users(JSON Responce)
app.get('/users',(req, res) => {
  const users = [
    { id: 1, name: 'Bansi', gender: 'Female', city: 'Nadiyad'},
    { id: 2, name: 'Bhumi', gender:'Female', city: 'Surat'},
    { id: 3, name: 'Urmi', gender: 'Female', city: 'Ahmedabad'},
    { id: 4, name: 'Krish', gender: 'Male', city: 'Rajkot'},
    { id: 5, name: 'Dhruv', gender: 'Male', city: 'Mumbai'}
  ];

  res.json(users);

});

//Start Server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
})