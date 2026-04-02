const express = require('express');
const router = express.Router();

const { createTransaction, getTransactions } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.post('/', protect, authorizeRoles('admin'), createTransaction);
router.get('/', protect, getTransactions);

module.exports = router;