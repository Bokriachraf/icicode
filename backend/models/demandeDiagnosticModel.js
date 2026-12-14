import mongoose from 'mongoose'

/**
 * Demande de diagnostic de mathématiques, déposée depuis ScopeArk par un élève (ou son parent).
 *
 * C'est une préinscription : aucun compte n'est requis. L'administrateur reçoit la demande,
 * appelle (ou écrit sur WhatsApp), puis fixe la date réelle du diagnostic avec un professeur.
 * La date saisie par l'élève n'est qu'une préférence.
 */
const demandeDiagnosticSchema = new mongoose.Schema(
  {
    prenom: { type: String, required: true, trim: true, maxlength: 60 },
    nom: { type: String, default: null, trim: true, maxlength: 60 },

    // Numéro joignable (élève ou parent), normalisé : chiffres avec « + » éventuel
    tel: { type: String, required: true, trim: true },
    canalPrefere: { type: String, enum: ['whatsapp', 'appel'], default: 'whatsapp' },
    // true si le numéro est celui d'un parent ou tuteur
    numeroDuParent: { type: Boolean, default: false },

    pays: { type: String, enum: ['TN', 'CA', 'FR'], default: null },
    ageEleve: { type: Number, min: 5, max: 99, default: null },
    niveauSouhaite: { type: String, default: null, trim: true, maxlength: 80 },

    // Préférences de l'élève
    dateSouhaitee: { type: Date, required: true },
    creneau: { type: String, enum: ['matin', 'apres-midi', 'soir'], default: 'soir' },
    commentaire: { type: String, default: null, trim: true, maxlength: 500 },

    // Consentement à être recontacté (obligatoire)
    consentement: { type: Boolean, required: true },
    consentementDate: { type: Date, default: null },

    source: { type: String, default: 'scopeark' },

    // Suivi administratif
    status: {
      type: String,
      enum: ['Nouvelle', 'Contactée', 'Planifiée', 'Réalisée', 'Sans réponse', 'Annulée'],
      default: 'Nouvelle',
    },
    vu: { type: Boolean, default: false },
    commentaireAdmin: { type: String, default: null },
    // Date réelle du diagnostic, fixée par l'admin après l'appel
    dateDiagnostic: { type: Date, default: null },
  },
  { timestamps: true }
)

demandeDiagnosticSchema.index({ createdAt: -1 })
demandeDiagnosticSchema.index({ tel: 1, createdAt: -1 })

const DemandeDiagnostic =
  mongoose.models.DemandeDiagnostic || mongoose.model('DemandeDiagnostic', demandeDiagnosticSchema)

export default DemandeDiagnostic
