const express = require('express');
const { getUsers, getUserById, updateUserStatus } = require('../controllers/userController');

const router = express.Router();

router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/:userId/status', updateUserStatus);

module.exports = router;