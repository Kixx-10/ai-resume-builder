const express = require('express');
const router = express.Router();
const resumeController = require('../controller/resumeController');

router.post('/create', resumeController.create);

module.exports = router;
