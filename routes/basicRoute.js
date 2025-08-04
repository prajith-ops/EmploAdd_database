const express = require('express');
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

let data = [
  { id: 1, name: "Roshan", designation: "Manager", location: "Adoor", salary: 10000 },
  { id: 2, name: "Roshin", designation: "Engineer", location: "Kollam", salary: 12000 },
  { id: 3, name: "Albin", designation: "Intern", location: "KNPY", salary: 8000 }
];

function employeeroutes(nav) {
  router.get('/', (req, res) => {
    res.render("home", {
      title: 'EJS',
      data,
      nav
    });
  });
  router.get('/form', (req, res) => {
    res.render("addemployee", {
      title: "Add Employee",
      nav,
      employee: null,
      index: null
    });
  });
  router.get('/edit/:index', (req, res) => {
    const index = parseInt(req.params.index);
    res.render("addemployee", {
      title: "Edit Employee",
      nav,
      employee: data[index],
      index
    });
  });
  router.post('/add', (req, res) => {
    data.push(req.body);
    res.redirect('/basic');
  });
  router.post('/update/:index', (req, res) => {
    const index = parseInt(req.params.index);
    if (data[index]) {
      data[index].name = req.body.name;
      data[index].designation = req.body.designation;
      data[index].place = req.body.place;
      data[index].salary = req.body.salary;
    }
    res.redirect('/basic');
  });
  router.post('/delete/:index', (req, res) => {
    const i = parseInt(req.params.index);
    data.splice(i, 1);
    res.redirect('/basic');
  });

  return router;
}

module.exports = employeeroutes;
