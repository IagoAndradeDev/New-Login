import cors from "cors"
import express from "express"
import { db } from "./prisma/db.js"

const DATA = db.orm.users // Substitua "User" pelo nome do modelo que você deseja consultar
const app = express()

app.use(cors())
app.use(express.json())

const port = process.env.PORT ?? 5173

app.listen(port, () => {
  console.log(`Servidor iniciado! http://localhost:${port}`)
})

app.get("/login", (req, res) => {
  console.log("TESTE")
  res.status(200).json({ message: "Dados consultados com sucesso!", resultado: "TESTE" })
})

app.post("/users", async (req, res) => {
  try {
    const { nome, email, senha } = req.body
    const user = await DATA.create({
      nome: nome,
      email: email,
      senha: senha
    })

    return res.status(201).json({ message: "Você cadastrou um novo usuario!", resultado: user })
  } catch (error) {
    if (error.code === 11000) {
      res.status(409).json({ message: "Este Usuario ou E-mail já foram cadastrados!" })
    }

    res.status(500).json({ message: "Erro interno no servidor!" })
  }
})
