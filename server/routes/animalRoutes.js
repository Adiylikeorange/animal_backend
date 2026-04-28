const express = require('express');
const router = express.Router();
const {
  getAnimals,
  getAnimalById,
  createAnimal,
  updateAnimal,
  deleteAnimal,
  getCategoryStats,
} = require('../controllers/animalController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/stats/categories', getCategoryStats); // Must be before /:id
router.get('/', getAnimals);
router.get('/:id', getAnimalById);

// Protected routes (admin only)
router.post('/', protect, createAnimal);
router.put('/:id', protect, updateAnimal);
router.delete('/:id', protect, deleteAnimal);

module.exports = router;
