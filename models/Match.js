import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema({
  date: Date,
  homeTeam: String,
  awayTeam: String,
  homeScore: Number,
  awayScore: Number,
  players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Player' }]
}, { timestamps: true });

export default mongoose.model('Match', matchSchema);
