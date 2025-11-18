const Property = require('../models/Property');

// Create Property
exports.createProperty = async (req, res) => {
  try {
    const { title, description, location, price } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const newProperty = new Property({
      title,
      description,
      location,
      price,
      imageUrl
    });

    await newProperty.save();
    res.status(201).json(newProperty);
  } catch (err) {
    res.status(500).json({ message: 'Error creating property', error: err.message });
  }
};


// Get Approved Properties
exports.getApprovedProperties = async (req, res) => {
  try {
    const properties = await Property.find({ isApproved: true });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Controller to get all properties with owner info
exports.getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate('owner', 'name email');
    res.json(properties);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};