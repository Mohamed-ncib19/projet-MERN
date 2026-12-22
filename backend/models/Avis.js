import mongoose from 'mongoose';

const avisSchema = new mongoose.Schema(
  {
    evenement: { type: mongoose.Schema.Types.ObjectId, ref: 'Evenement', required: true },
    membre: { type: mongoose.Schema.Types.ObjectId, ref: 'Membre', required: true },
    note: {
      type: Number,
      required: [true, 'La note est obligatoire'],
      min: [1, 'La note minimale est 1'],
      max: [5, 'La note maximale est 5'],
    },
    commentaire: { type: String, required: [true, 'Le commentaire est obligatoire'], trim: true },
  },
  { timestamps: true }
);

// Un membre ne peut donner qu'un seul avis par événement
avisSchema.index({ evenement: 1, membre: 1 }, { unique: true });

export default mongoose.model('Avis', avisSchema);
