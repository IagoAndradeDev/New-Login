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

app.post("/login", async (req, res) => {
  try {
    const { nome, senha } = req.body

    if (typeof nome !== "string" || typeof senha !== "string" || !nome.trim() || !senha.trim()) {
      return res.status(400).json({ message: "Insira os dados válidos!" })
    }

    if (nome.length < 3) {
      return res.status(400).json({ message: "O usuário precisa ter pelo menos 3 caracteres." })
    }

    const nomeTratado = nome.trim().toLowerCase()
    const user = await DATA.where({ nome: nomeTratado }).all()

    if (user.length === 0) {
      return res.status(401).json({ message: "Usuário ou senha incorretos." })
    }

    const senhaCorreta = await bcrypt.compare(senha, user[0].senha)

    if (!senhaCorreta) {
      return res.status(401).json({ message: "Usuário ou senha incorretos." })
    }

    return res.status(200).json({ message: "Login realizado com sucesso!" })
  } catch (error) {
    return res.status(500).json({ message: "Erro interno no servidor!" })
  }
})

app.get("/nomes", async (req, res) => {
  try {
    const { item, type } = req.query
    const camposPermitidos = ["nome", "email"]

    if (!item.trim() || !camposPermitidos.includes(type)) {
      return res.status(400).json({ message: "Insira os dados validos!" })
    }

    if (type === "nome" && item.length < 3) {
      return res.status(400).json({
        message: "O usuário precisa ter pelo menos 3 caracteres."
      })
    }

    if (type === "email") {
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(item)

      if (!emailValido) {
        return res.status(400).json({
          message: "Digite um endereço de e-mail válido."
        })
      }
    }

    const valor = item.trim().toLowerCase()

    const user = await DATA.where({ [type]: valor }).all()

    const disponivel = user.length === 0

    return res.status(200).json({
      message: disponivel ? "Disponivel." : "Esse dado está em uso.",
      status: disponivel ? "Disponivel" : "Não Disponivel"
    })
  } catch (error) {
    return res.status(500).json({
      message: "Erro interno no servidor!"
    })
  }
})

app.post("/cadastro", async (req, res) => {
  try {
    const { nome, email, senha } = req.body

    if (
      typeof nome !== "string" ||
      typeof email !== "string" ||
      typeof senha !== "string" ||
      !nome.trim() ||
      !email.trim() ||
      !senha
    ) {
      return res.status(400).json({ message: "Insira os dados válidos!" })
    }

    if (nome.length < 3) {
      return res.status(400).json({ message: "O usuário precisa ter pelo menos 3 caracteres." })
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    if (!emailValido) {
      return res.status(400).json({ message: "Digite um endereço de e-mail válido." })
    }

    if (
      senha.length < 8 ||
      !/[a-z]/.test(senha) ||
      !/[A-Z]/.test(senha) ||
      !/\d/.test(senha) ||
      !/[^a-zA-Z0-9]/.test(senha)
    ) {
      return res.status(400).json({ message: "A senha não atende aos requisitos mínimos." })
    }

    const senhaCriptocrafada = await bcrypt.hash(senha, 10)
    const nomeTratado = nome.trim().toLowerCase()
    const emailTratado = email.trim().toLowerCase()

    await DATA.create({
      nome: nomeTratado,
      email: emailTratado,
      senha: senhaCriptocrafada
    })

    return res.status(201).json({ message: "Você cadastrou um novo usuario!" })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Este usuário ou e-mail já foram cadastrados!"
      })
    }

    return res.status(500).json({
      message: "Erro interno no servidor!"
    })
  }
})
