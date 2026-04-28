const Animal = require('../models/Animal');

/**
 * @desc    Get all animals with optional filtering, search, and pagination
 * @route   GET /api/animals
 * @access  Public
 *
 * Query params:
 *   - category: filter by category (e.g., "Mammals")
 *   - search: text search on name, description, scientificName
 *   - page: page number (default 1)
 *   - limit: items per page (default 12)
 *   - sort: sort field (default "-createdAt")
 */
const getAnimals = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12, sort = '-createdAt' } = req.query;

    // Build filter query
    const filter = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { scientificName: { $regex: search, $options: 'i' } },
      ];
    }

    // Calculate pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    // Execute query with pagination
    const [animals, total] = await Promise.all([
      Animal.find(filter).sort(sort).skip(skip).limit(limitNum),
      Animal.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: animals,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Error fetching animals:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching animals',
    });
  }
};

/**
 * @desc    Get a single animal by ID
 * @route   GET /api/animals/:id
 * @access  Public
 */
const getAnimalById = async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found',
      });
    }

    res.status(200).json({
      success: true,
      data: animal,
    });
  } catch (error) {
    // Handle invalid MongoDB ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Animal not found',
      });
    }
    console.error('Error fetching animal:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching animal',
    });
  }
};

/**
 * @desc    Create a new animal
 * @route   POST /api/animals
 * @access  Private (Admin only)
 */
const createAnimal = async (req, res) => {
  try {
    const animal = await Animal.create(req.body);

    res.status(201).json({
      success: true,
      data: animal,
      message: 'Animal created successfully',
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    console.error('Error creating animal:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating animal',
    });
  }
};

/**
 * @desc    Update an animal by ID
 * @route   PUT /api/animals/:id
 * @access  Private (Admin only)
 */
const updateAnimal = async (req, res) => {
  try {
    const animal = await Animal.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // Return updated document
      runValidators: true, // Run schema validations on update
    });

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found',
      });
    }

    res.status(200).json({
      success: true,
      data: animal,
      message: 'Animal updated successfully',
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    console.error('Error updating animal:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating animal',
    });
  }
};

/**
 * @desc    Delete an animal by ID
 * @route   DELETE /api/animals/:id
 * @access  Private (Admin only)
 */
const deleteAnimal = async (req, res) => {
  try {
    const animal = await Animal.findByIdAndDelete(req.params.id);

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Animal deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting animal:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting animal',
    });
  }
};

/**
 * @desc    Get category statistics (count per category)
 * @route   GET /api/animals/stats/categories
 * @access  Public
 */
const getCategoryStats = async (req, res) => {
  try {
    const stats = await Animal.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const total = await Animal.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        categories: stats,
        total,
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching statistics',
    });
  }
};

module.exports = {
  getAnimals,
  getAnimalById,
  createAnimal,
  updateAnimal,
  deleteAnimal,
  getCategoryStats,
};
