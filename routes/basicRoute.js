const express = require('express');
const datamodels = require('../models/datamodels');
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

function employeeroutes(nav) {
  
  // Display all employees
  router.get('/', async (req, res) => {
    try {
      const employees = await datamodels.find();
      res.render("home", {
        title: 'EJS',
        employees,
        nav
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  // Form for adding employee
  router.get('/form', (req, res) => {
    res.render("addemployee", {
      title: "Add Employee",
      nav,
      employee: null
    });
  });

  // Add new employee
  router.post('/add', async (req, res) => {
    try {
      const newEmployee = new datamodels(req.body);
      await newEmployee.save();
      res.redirect('/basic');
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  // Edit form
  router.get('/edit/:id', async (req, res) => {
    try {
      const employee = await datamodels.findById(req.params.id);
      res.render("addemployee", {
        title: "Edit Employee",
        nav,
        employee
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  // Update employee
  router.post('/update/:id', async (req, res) => {
    try {
      await datamodels.findByIdAndUpdate(req.params.id, req.body);
      res.redirect('/basic');
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  // Delete employee
  router.post('/delete/:id', async (req, res) => {
    try {
      await datamodels.findByIdAndDelete(req.params.id);
      res.redirect('/basic');
    } catch (err) {
      res.status(500).send(err.message);
    }
  });

  return router;
}

module.exports = employeeroutes;
