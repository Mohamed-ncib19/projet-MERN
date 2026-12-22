import mongoose from 'mongoose';

// Relation 1:N : un événement contient plusieurs ateliers
const atelierSchema = new mongoose.Schema({
  evenement: { type: mongoose.Schema.Types.ObjectId, ref: 'Evenement', required: true },
  titre: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
  animateur: { type: String, required: [true, "L'animateur est obligatoire"] },
  heure: { type: String, required: [true, "L'heure est obligatoire"] }, // ex : "14:00"
});

export default mongoose.model('Atelier', atelierSchema);
