const express = require('express');
const { createGroupMessage, getAllMessages } = require('../controllers/messageController');

const router = express.Router();

router.post('/group', createGroupMessage);
router.get('/all', getAllMessages);

module.exports = router;