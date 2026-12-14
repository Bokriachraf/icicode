
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { connectDB } from './config/db.js'
import shipmentRoutes from './routes/shipmentRoutes.js'
import inscriptionRoutes from './routes/inscriptionRoutes.js'
import userRouter from './routes/userRoute.js'
import courseRouter from './routes/courseRoutes.js'
import niveauRouter from './routes/niveauRoutes.js'
import chapitreRouter from './routes/chapitreRoutes.js'
import exerciceRouter from './routes/exerciceRoutes.js'
import seanceRouter from './routes/seanceRoutes.js'
import progressionRouter from './routes/progressionRoutes.js'
import userAdminRouter from './routes/userAdminRoutes.js'
import groupeRouter from './routes/groupeRoutes.js'
import affectationRouter from './routes/affectationRoutes.js'
import planRouter from './routes/planRoutes.js'
import abonnementRouter from './routes/abonnementRoutes.js'
import paiementRouter from './routes/paiementRoutes.js'
import demandeDiagnosticRouter from './routes/demandeDiagnosticRoutes.js'

dotenv.config()
connectDB()

const app = express()

app.use(cors())
// `rawBody` : corps brut conservé pour vérifier la signature des demandes venant de ScopeArk
app.use(express.json({ verify: (req, _res, buf) => { req.rawBody = buf } }))
app.use(express.urlencoded({ extended: true }));
app.use('/api/users', userRouter);
app.use('/api/shipments', shipmentRoutes)
app.use('/api/inscription', inscriptionRoutes)
app.use('/api/courses', courseRouter)
app.use('/api/niveaux', niveauRouter)
app.use('/api/chapitres', chapitreRouter)
app.use('/api/exercices', exerciceRouter)
app.use('/api/seances', seanceRouter)
app.use('/api/progression', progressionRouter)
app.use('/api/admin/users', userAdminRouter)
app.use('/api/groupes', groupeRouter)
app.use('/api/affectations', affectationRouter)
app.use('/api/plans', planRouter)
app.use('/api/abonnements', abonnementRouter)
app.use('/api/paiements', paiementRouter)
app.use('/api/demandes-diagnostic', demandeDiagnosticRouter)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
