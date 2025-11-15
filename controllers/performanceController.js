import Player from '../models/Player.js';

// Get all player performance stats
export const getAllPerformances = async (req, res) => {
  try {
    const players = await Player.find();
    res.json(players);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update player performance data
export const updatePerformance = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id);
    if (!player) return res.status(404).json({ message: 'Player not found' });

    player.stats = { ...player.stats, ...req.body.stats };
    await player.save();
    res.json(player);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new player performance record
export const createPerformance = async (req, res) => {
  try {
    const { name, position, stats } = req.body;

    // Validate required fields
    if (!name || !position) {
      return res.status(400).json({ 
        message: 'Name and position are required' 
      });
    }

    // Create new player with performance stats
    const newPlayer = new Player({
      name,
      position,
      stats: stats || {
        goals: 0,
        assists: 0,
        matches: 0,
        yellowCards: 0,
        redCards: 0
      }
    });

    const savedPlayer = await newPlayer.save();
    res.status(201).json({
      message: 'Player performance created successfully',
      player: savedPlayer
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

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

