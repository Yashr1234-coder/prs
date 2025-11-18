const Property = require('../models/Property');
const User = require('../models/User');

// Approve Property
exports.approveProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );
    res.json(property);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getUserCount = async (req, res) => {
  try {
    const count = await User.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getPropertyCount = async (req, res) => {
  try {
    const count = await Property.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
// Get All Users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');  // Exclude passwords
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

//delete propertym  
exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    res.json(property);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
exports.getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find()
      .populate('owner', 'name email');  // ✅ Populates owner's name + email only

    res.json(properties);
  } catch (err) {
    console.error('Error fetching properties:', err);
    res.status(500).json({ message: 'Server Error' });
  }
};