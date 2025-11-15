import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'coach', 'analyst'], default: 'coach' }
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;

// Get a single player's profile by ID
export const getPlayerProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findById(id).select('-__v');
    if (!player) return res.status(404).json({ message: 'Player not found' });
    res.json(player);
  } catch (err) {
    // Handle invalid ObjectId or other errors
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid player ID' });
    }
    res.status(500).json({ message: err.message });
  }
};
