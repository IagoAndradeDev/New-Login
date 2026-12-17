import bcrypt from "bcrypt"
import cors from "cors"
import express from "express"
import { db } from "./prisma/db.js"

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
    const user = await DATA.where({ nome: nome }).all()

    if (user.length === 0) {
      return res.status(404).json({ message: "Usuário não encontrado." })
    }

    const senhaCorreta = await bcrypt.compare(senha, user[0].senha)

    if (!senhaCorreta) {
      return res.status(401).json({ message: "Senha incorreta." })
    }

    return res.status(201).json({ message: "Login realizado com sucesso!", resultado: user })
  } catch (error) {
    res.status(500).json({ message: "Erro interno no servidor!" })
  }
})

app.get("/nomes", async (req, res) => {
  try {
    const { item, type } = req.query

    const camposPermitidos = ["nome", "email"]

    if (!item || !camposPermitidos.includes(type)) {
      return res.status(400).json({
        message: "Dados inválidos."
      })
    }

    const user = await DATA.where({ [type]: item }).all()
    const disponivel = user.length === 0

    if (type === "email") {
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item)

      if (!emailValido) {
        return res.status(200).json({
          message: "Esse e-mail é inválido.",
          nomeDisponivel: "Não Disponivel"
        })
      }
    }

    return res.status(200).json({
      message: disponivel ? "Disponivel." : "Esse dado está em uso.",
      nomeDisponivel: disponivel ? "Disponivel" : "Não Disponivel"
    })
  } catch (error) {
    return res.status(500).json({
      message: "Erro interno no servidor!"
    })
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
