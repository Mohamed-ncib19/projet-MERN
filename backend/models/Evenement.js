import mongoose from 'mongoose';

const evenementSchema = new mongoose.Schema(
  {
    titre: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    description: { type: String, required: [true, 'La description est obligatoire'] },
    date: { type: Date, required: [true, 'La date est obligatoire'] },
    lieu: { type: String, required: [true, 'Le lieu est obligatoire'] },
    capacite: {
      type: Number,
      required: [true, 'Le nombre de places est obligatoire'],
      min: [1, 'Il faut au moins une place'],
    },
    // Relation N:N : un événement a plusieurs membres, un membre a plusieurs événements
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Membre' }],
  },
  { timestamps: true }
);

export default mongoose.model('Evenement', evenementSchema);
