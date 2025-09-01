const express = require('express')
const app = express()
const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/company');
const Employee = require('./models/Employee.js')

const port = 3000
app.set('view engine', 'ejs');

const getRandom = (arr)=>{
    let rno = Math.floor(Math.random()*arr.length)
    return arr[rno]
}

app.get('/', (req, res) => {
  res.render('index', {foo: 'FOO'});
})

let randomNames = ['Rohan', 'Sohan', 'Mohan', 'Aman', 'Naman', 'Raman', 'Suman', 'Karan', 'Arjun', 'Varun']
let randomLang = ['JavaScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'Go', 'Rust', 'PHP', 'Swift']
let randomCity = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow']
let randomBoolean = [true, false]
app.get('/generate', async (req, res) => {
    //clear the collection
    await Employee.deleteMany({})
    
    // generate random data
    for (let i = 0; i < 10; i++) {
        let e = await Employee.create({
            name: getRandom(randomNames),
            salary: getRandom([20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000, 100000]),
            language: getRandom(randomLang),
            city: getRandom(randomCity),
            isManager: Math.random() > 0.5 ? true : false
        });

        console.log(e)
    }

    res.render('index', { foo: 'FOO' });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
