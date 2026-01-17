import { Request, Response } from 'express'
import { createPaciente, getPacientes } from '../services/paciente.service'

export const createPacienteController = async (req: Request, res: Response) => {
    try {
        const newPaciente = await createPaciente(req.body)
        res.status(201).json(newPaciente)
    } catch (error) {
        res.status(500).json({ message: 'Error creating paciente', error })
    }
}

export const getPacientesController = async (req: Request, res: Response) => {
    try {
        const pacientes = await getPacientes()
        res.status(200).json(pacientes)
    } catch (error) {
        res.status(500).json({ message: 'Error fetching pacientes', error })
    }
}