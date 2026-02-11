const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

console.log('userController =', userController); // ← add this line

router.get('/', userController.getUsers);
router.post('/add', userController.addUser);
router.put('/update/:id', userController.updateUser);
router.delete('/delete/:id', userController.deleteUser);

module.exports = router;
