import { Router } from 'express'
import { createPacienteController, getPacientesController } from '../controllers/paciente.controller'

const router = Router()

router.post('/pacientes', createPacienteController)
router.get('/pacientes', getPacientesController)

export default router