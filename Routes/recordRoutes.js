const express = require('express');
const router = express.Router();
const {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord
} = require('../Controllers/recordController');

const { protect, authorize } = require('../Middlewares/authMiddleware');



router.use(protect);



router.get('/', getRecords);
router.get('/:id', getRecordById);



router.post('/', authorize('admin'), createRecord);
router.put('/:id', authorize('admin'), updateRecord);
router.delete('/:id', authorize('admin'), deleteRecord);

module.exports = router;
