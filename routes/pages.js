const express = require('express');
const router = express.Router();
const { projects } = require('../data/projects');

router.get('/', (req, res) => {
  res.render('index', {
    title: 'Home',
    pageTitle: 'Environmental Projects & Initiatives',
  });
});

router.get('/projects', (req, res) => {
  res.render('projects', {
    title: 'Projects',
    pageTitle: 'Our Projects',
    projects,
  });
});

router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About',
    pageTitle: 'About Us',
  });
});

module.exports = router;
