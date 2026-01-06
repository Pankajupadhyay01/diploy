const User = require('../models/User');

const createUser = async (req, res) => {
  try {
    const { username, email } = req.body;
    console.log(username, email);

    const user = new User({ username, email });
    await user.save();

    res.status(201).json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createUser };