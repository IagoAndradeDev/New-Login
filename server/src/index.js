import cors from "cors"
import express from "express"
import { db } from "./prisma/db.js"
import bcrypt from "bcrypt"

const DATA = db.orm.users 
const app = express()

app.use(cors())
app.use(express.json())

const port = process.env.PORT ?? 5173

app.listen(port, () => {
  console.log(`Servidor iniciado! http://localhost:${port}`)
})

app.get("/users", async (req, res) => {
  try {
    const { nome, senha } = req.query
    const user = await DATA.where({nome: nome}).all()
  
    if (user.length === 0) {
    return res.status(404).json({ message: 'Usuário não encontrado.' })
    }
  
    const senhaCorreta = await bcrypt.compare(senha, user[0].senha)

    if (!senhaCorreta) {
      return res.status(401).json({ message: 'Senha incorreta.' })
    }

    return res.status(201).json({ message: "Login realizado com sucesso!", resultado: user })
  } catch (error) {


    res.status(500).json({ message: "Erro interno no servidor!" })
  }
})


app.post("/users", async (req, res) => {
  try {
    const { nome, email, senha } = req.body

    const senhaCriptocrafada = await bcrypt.hash(senha, 10)

    const user = await DATA.create({
      nome: nome,
      email: email,
      senha: senhaCriptocrafada
    })

    

    return res.status(201).json({ message: "Você cadastrou um novo usuario!", resultado: user })
  } catch (error) {
    if (error.code === 11000) {
      res.status(409).json({ message: "Este Usuario ou E-mail já foram cadastrados!" })
    }

    res.status(500).json({ message: "Erro interno no servidor!" })
  }
})
