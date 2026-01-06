const GroupMessage = require('../models/GroupMessage');

const createGroupMessage = async (req, res) => {
  try {
    const { sender, content } = req.body;
    
    const groupMessage = new GroupMessage({
      sender,
      content
    });
    
    await groupMessage.save();
    
    const populatedMessage = await GroupMessage.findById(groupMessage._id)
      .populate('sender', 'username');
    
    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getAllMessages = async (req, res) => {
  try {
    const messages = await GroupMessage.find({})
      .populate('sender', 'username')
      .sort({ createdAt: 1 })
      .limit(100);

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createGroupMessage, getAllMessages };