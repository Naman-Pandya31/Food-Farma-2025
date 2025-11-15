const User = require('../models/User');
const Product = require('../models/Product');

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, phone, address, city, state, zipCode } = req.body;

    // Authorization: User can only update their own profile
    if (id !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this profile',
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Update allowed fields
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (address) user.address = address;
    if (city) user.city = city;
    if (state) user.state = state;
    if (zipCode) user.zipCode = zipCode;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message,
    });
  }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Public
const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user',
      error: error.message,
    });
  }
};

// @desc    Get farmer dashboard
// @route   GET /api/users/farmer/dashboard
// @access  Private (Farmer)
const getFarmerDashboard = async (req, res, next) => {
  try {
    const farmerId = req.userId;

    // Get farmer info
    const farmer = await User.findById(farmerId);

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found',
      });
    }

    // Get farmer's products
    const totalProducts = await Product.countDocuments({ farmerId });
    const approvedProducts = await Product.countDocuments({
      farmerId,
      isApproved: true,
    });

    // Calculate total sales (from orders)
    const products = await Product.find({ farmerId });
    const productIds = products.map((p) => p._id);

    res.status(200).json({
      success: true,
      dashboard: {
        farmer: {
          name: farmer.name,
          email: farmer.email,
          phone: farmer.phone,
        },
        products: {
          total: totalProducts,
          approved: approvedProducts,
          pending: totalProducts - approvedProducts,
        },
      },
    });
  } catch (error) {
    console.error('Get farmer dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching farmer dashboard',
      error: error.message,
    });
  }
};

module.exports = {
  updateProfile,
  getUserById,
  getFarmerDashboard,
};