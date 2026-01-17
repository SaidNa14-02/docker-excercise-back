import prisma from '../database/database'
import { Paciente } from '../../generated/prisma/client'

export const createPaciente = async (pacienteData: Omit<Paciente, 'id'>): Promise<Paciente> => {
    return prisma.paciente.create({
        data: pacienteData
    })
}

export const getPacientes = async (): Promise<Paciente[]> => {
    return prisma.paciente.findMany()
}