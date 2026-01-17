import express, { Application } from "express";
import pacienteRoutes from './routes/paciente.routes'


const app: Application = express()
const PORT = 3000

app.use(express.json()) 
app.use('/api', pacienteRoutes) 

app.listen(PORT, ()=>{
    console.log("Servidor escuchando en puerto 3000")
})