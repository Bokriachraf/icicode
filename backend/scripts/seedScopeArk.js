// backend/scripts/seedScopeArk.js
//
// Crée (sans doublons, relançable) :
//  - les niveaux québécois Secondaire 1 à 5 ;
//  - pour chaque niveau québécois : 2 plans en CAD ;
//  - pour chaque niveau français collège/lycée déjà présent en base : 2 plans en EUR.
//
// Offres (mêmes chiffres dans les deux devises) :
//   « Maths — 4 h »        40
//   « Maths — 8 h / mois » 80
//
// N'affecte AUCUN plan ni niveau tunisien existant.
//
// Usage :   node backend/scripts/seedScopeArk.js           (crée)
//           DRY_RUN=1 node backend/scripts/seedScopeArk.js (affiche sans écrire)
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Niveau from '../models/niveauModel.js'
import Plan from '../models/planModel.js'

dotenv.config()

const DRY = process.env.DRY_RUN === '1'
const FORMATION = 'Mathématiques & Python' // nom de formation déjà proposé à l'inscription

const OFFRES = [
  { suffixe: '4 h',         heures: 4, prix: 40, description: '4 heures de cours individuels en visio, à utiliser en 1 mois.' },
  { suffixe: '8 h / mois',  heures: 8, prix: 80, description: '8 heures de cours individuels par mois (2 h par semaine).' },
]

const NIVEAUX_QC = [
  { nom: 'Secondaire 1', ordre: 1, categorie: 'college' },
  { nom: 'Secondaire 2', ordre: 2, categorie: 'college' },
  { nom: 'Secondaire 3', ordre: 3, categorie: 'lycee' },
  { nom: 'Secondaire 4', ordre: 4, categorie: 'lycee' },
  { nom: 'Secondaire 5', ordre: 5, categorie: 'lycee' },
]

async function creerPlans(niveau, devise) {
  for (const o of OFFRES) {
    const filtre = { niveauId: niveau._id, formation: FORMATION, devise, heures: o.heures }
    const existe = await Plan.findOne(filtre)
    if (existe) {
      console.log(`  = plan déjà présent : ${niveau.nom} · ${o.heures} h · ${devise}`)
      continue
    }
    console.log(`  + plan ${DRY ? '(simulation) ' : ''}: ${niveau.nom} · ${o.heures} h · ${o.prix} ${devise}`)
    if (!DRY) {
      await Plan.create({
        nom: `Maths — ${o.suffixe}`,
        formation: FORMATION,
        niveauId: niveau._id,
        prix: o.prix,
        devise,
        heures: o.heures,
        dureeEngagement: 1,
        description: o.description,
        actif: true,
      })
    }
  }
}

async function main() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log(DRY ? '--- SIMULATION (rien n\'est écrit) ---' : '--- Création ---')

  // 1) Niveaux québécois + plans CAD
  console.log('\nNiveaux québécois / plans CAD')
  for (const n of NIVEAUX_QC) {
    let niveau = await Niveau.findOne({ nom: n.nom, systeme: 'quebecois' })
    if (!niveau) {
      console.log(`+ niveau ${DRY ? '(simulation) ' : ''}: ${n.nom}`)
      niveau = DRY
        ? { _id: new mongoose.Types.ObjectId(), nom: n.nom }
        : await Niveau.create({ ...n, systeme: 'quebecois', actif: true })
    } else {
      console.log(`= niveau déjà présent : ${n.nom}`)
    }
    await creerPlans(niveau, 'CAD')
  }

  // 2) Niveaux français existants + plans EUR
  console.log('\nNiveaux français existants / plans EUR')
  const francais = await Niveau.find({
    systeme: 'francais',
    categorie: { $in: ['college', 'lycee'] },
    actif: true,
  }).sort({ ordre: 1 })

  if (francais.length === 0) {
    console.log('! Aucun niveau français collège/lycée trouvé : créez-les d\'abord (admin), puis relancez.')
  }
  for (const niveau of francais) {
    console.log(`* ${niveau.nom}`)
    await creerPlans(niveau, 'EUR')
  }

  console.log('\nTerminé.')
  await mongoose.disconnect()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
