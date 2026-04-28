const mongoose = require('mongoose');

/**
 * Animal Schema - Represents a single animal entry in the encyclopedia.
 * Categories are restricted to 5 predefined types.
 */
const animalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Animal name is required'],
      trim: true,
      index: true,
    },
    scientificName: {
      type: String,
      required: [true, 'Scientific name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Mammals', 'Birds', 'Reptiles', 'Aquatic', 'Insects'],
        message: '{VALUE} is not a valid category',
      },
    },
    habitat: {
      type: String,
      required: [true, 'Habitat is required'],
      trim: true,
    },
    diet: {
      type: String,
      required: [true, 'Diet is required'],
      trim: true,
    },
    lifespan: {
      type: String,
      required: [true, 'Lifespan is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    conservationStatus: {
      type: String,
      default: 'Least Concern',
      enum: [
        'Extinct',
        'Critically Endangered',
        'Endangered',
        'Vulnerable',
        'Near Threatened',
        'Least Concern',
        'Data Deficient',
      ],
    },
    images: {
      type: [String],
      default: [],
    },
    funFacts: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  }
);

// Create text index for search functionality
animalSchema.index({ name: 'text', description: 'text', scientificName: 'text' });

module.exports = mongoose.model('Animal', animalSchema);
