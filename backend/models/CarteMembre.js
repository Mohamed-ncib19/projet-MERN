import mongoose from 'mongoose';

// Relation 1:1 : "unique" garantit une seule carte par membre
const carteMembreSchema = new mongoose.Schema({
  membre: { type: mongoose.Schema.Types.ObjectId, ref: 'Membre', required: true, unique: true },
  numero: { type: String, required: true, unique: true },
  dateAdhesion: { type: Date, default: Date.now },
});

export default mongoose.model('CarteMembre', carteMembreSchema);
