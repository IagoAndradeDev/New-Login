import { createHash, randomBytes, randomInt } from "node:crypto"
import bcrypt from "bcrypt"
import cors from "cors"
import express from "express"
import nodemailer from "nodemailer"
import { db } from "./prisma/db.js"

const DATA = db.orm.users
const app = express()

app.use(cors())
app.use(express.json())

const port = process.env.PORT ?? 5173

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

app.listen(port, () => {
  console.log(`Servidor iniciado! http://localhost:${port}`)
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
    console.error(error)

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
    console.error(error)

    return res.status(500).json({ message: "Erro interno no servidor!" })
  }
})

app.post("/redefinir", async (req, res) => {
  try {
    const { email } = req.body

    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({ message: "Insira os dados válidos!" })
    }

    const emailFormatado = email.trim().toLowerCase()
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailFormatado)

    if (!emailValido) {
      return res.status(400).json({ message: "Digite um endereço de e-mail válido." })
    }

    const user = await DATA.where({ email: emailFormatado }).all()

    if (user.length === 0) {
      return res.status(401).json({ message: "Email não encontrado!" })
    }

    const registroExistente = await db.orm.password_reset.where({ email: emailFormatado }).all()

    if (registroExistente.length > 0) {
      return res.status(409).json({
        message: "Já existe uma solicitação de recuperação para este e-mail!"
      })
    }

    const codigoGerado = gerarCodigo()
    const codigoHash = createHash("sha256").update(codigoGerado).digest("hex")

    console.log("Código gerado:", codigoGerado)

    await transporter.sendMail({
      from: `"Meu Sistema" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Código de recuperação de senha",
      html: `
    <h2>Recuperação de senha</h2>
    <p>Seu código de verificação é:</p>
    <h1>${codigoGerado}</h1>
    <p>Não compartilhe esse código com ninguém.</p>
  `
    })

    await db.orm.password_reset.create({
      email: emailFormatado,
      codigo: codigoHash,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    })

    return res.status(200).json({ message: "Solicitação realizada com sucesso!", status: true })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "Erro interno no servidor!" })
  }
})

app.post("/verificar-codigo", async (req, res) => {
  try {
    const { email, codigo } = req.body

    if (typeof email !== "string" || typeof codigo !== "string" || !email.trim() || !codigo.trim()) {
      return res.status(400).json({
        message: "Preencha todos os campos!"
      })
    }

    const emailFormatado = email.trim().toLowerCase()

    const registros = await db.orm.password_reset.where({ email: emailFormatado }).all()

    if (registros.length === 0) {
      return res.status(404).json({
        message: "Solicitação de recuperação não encontrada!"
      })
    }

    const codigoHash = createHash("sha256").update(codigo.trim()).digest("hex")

    const registro = registros.find((item) => item.codigo === codigoHash)

    if (!registro) {
      return res.status(401).json({
        message: "Código incorreto!"
      })
    }

    if (new Date() > new Date(registro.expiresAt)) {
      await db.orm.password_reset.where({ email: emailFormatado }).delete()
      return res.status(400).json({
        message: "Código expirado!"
      })
    }

    await db.orm.password_reset.where({ email: emailFormatado }).delete()
    const key = randomBytes(32).toString("hex")
    const keyHash = createHash("sha256").update(key).digest("hex")

    await db.orm.reset_authorization.create({
      email: emailFormatado,
      keyHash,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000)
    })

    return res.status(200).json({
      message: "Código validado com sucesso!",
      status: "Disponivel",
      key: keyHash
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: "Erro interno no servidor!"
    })
  }
})

app.post("/senha", async (req, res) => {
  try {
    const { key, senha } = req.body

    if (typeof key !== "string" || typeof senha !== "string" || senha.length < 8) {
      return res.status(400).json({
        message: "Dados inválidos!"
      })
    }

    const keyHash = key

    const autorizacoes = await db.orm.reset_authorization.where({ keyHash }).all()

    const autorizacao = autorizacoes[0]

    if (!autorizacao) {
      return res.status(401).json({
        message: "Autorização inválida!"
      })
    }

    if (new Date() > new Date(autorizacao.expiresAt)) {
      await db.orm.reset_authorization.where({ keyHash }).delete()
      return res.status(401).json({
        message: "Autorização expirada!"
      })
    }

    const senhaHash = await bcrypt.hash(senha, 12)

    await DATA.where({ email: autorizacao.email }).update({
      senha: senhaHash
    })

    await db.orm.reset_authorization.where({ keyHash }).delete()
    return res.status(200).json({
      message: "Senha alterada com sucesso!"
    })
  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: "Erro interno no servidor!"
    })
  }
})

function gerarCodigo(tamanho = 6) {
  const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
  let codigo = ""
  for (let i = 0; i < tamanho; i++) {
    codigo += caracteres[randomInt(caracteres.length)]
  }
  return codigo
}
