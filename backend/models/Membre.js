import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const membreSchema = new mongoose.Schema(
  {
    nom: { type: String, required: [true, 'Le nom est obligatoire'], trim: true },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "L'email n'est pas valide"],
    },
    motDePasse: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire'],
      minlength: [6, 'Le mot de passe doit contenir au moins 6 caractères'],
      select: false, // jamais renvoyé par les requêtes, sauf demande explicite
    },
    role: { type: String, enum: ['admin', 'membre'], default: 'membre' },
  },
  { timestamps: true }
);

// Avant chaque sauvegarde : hacher le mot de passe s'il a changé
membreSchema.pre('save', async function () {
  if (!this.isModified('motDePasse')) return;
  this.motDePasse = await bcrypt.hash(this.motDePasse, 10);
});

membreSchema.methods.verifierMotDePasse = function (motDePasse) {
  return bcrypt.compare(motDePasse, this.motDePasse);
};

export default mongoose.model('Membre', membreSchema);
