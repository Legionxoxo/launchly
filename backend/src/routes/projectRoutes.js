const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

router.get('/projects', projectController.getProjects);
router.get('/projects/:id', projectController.getProjectById);
router.get('/export', projectController.exportProjects);

module.exports = router;
