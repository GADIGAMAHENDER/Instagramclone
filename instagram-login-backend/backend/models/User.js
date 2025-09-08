const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  profilePicture: { type: String, default: '' },
  bio: { type: String, default: '' }
});

module.exports = mongoose.model('User', userSchema);
