import mongoose from 'mongoose';

const planSchema = new mongoose.Schema(
  {
    nom: { type: String, required: true },
    formation: { type: String, required: true }, // ex: "Mathématiques & Python", "Gaming"...
    niveauId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Niveau',
      required: true,
    },
    prix: { type: Number, required: true }, // montant dans la devise du plan, par période d'engagement
    // Devise du plan. Les plans existants n'ont pas ce champ : ils sont lus comme 'TND'.
    devise: { type: String, enum: ['TND', 'CAD', 'EUR'], default: 'TND' },
    // Heures de cours incluses (informatif, ex: 8 pour "8 h / mois"). Null = non précisé.
    heures: { type: Number, default: null },
    dureeEngagement: { type: Number, enum: [1, 3, 6, 12], default: 1 },
    description: { type: String },
    actif: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Plan = mongoose.model('Plan', planSchema);
export default Plan;
