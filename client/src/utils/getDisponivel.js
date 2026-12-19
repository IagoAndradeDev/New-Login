import api from "../services/api"

export async function getDisponivel(item, type, model, senhaOriginal = "") {
  if (!item.trim() || !type.trim()) {
    return model({ status: "", text: "" })
  }

  if (type === "senha") {
    const requisitos = []

    if (item.length < 8) requisitos.push("• Mínimo de 8 caracteres")
    if (!/[a-z]/.test(item)) requisitos.push("• Uma letra minúscula")
    if (!/[A-Z]/.test(item)) requisitos.push("• Uma letra maiúscula")
    if (!/\d/.test(item)) requisitos.push("• Um número")
    if (!/[^a-zA-Z0-9]/.test(item)) requisitos.push("• Um símbolo")

    const senhaValida = requisitos.length === 0

    return model({
      status: senhaValida ? "Disponivel" : "Não Disponivel",
      text: senhaValida ? "" : `Sua senha está fraca!\n${requisitos.join("\n")}`
    })
  }

  if (type === "senha-repetida") {
    const senhaIgual = item === senhaOriginal

    return model({
      status: senhaIgual ? "Disponivel" : "Não Disponivel",
      text: senhaIgual ? "" : "As senhas não coincidem."
    })
  }

  if (type === "nome" && item.length < 3) {
    return model({
      status: "Não Disponivel",
      text: "O usuário precisa ter pelo menos 3 caracteres."
    })
  }

  if (type === "email") {
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(item)

    if (!emailValido) {
      return model({
        status: "Não Disponivel",
        text: "Digite um endereço de e-mail válido."
      })
    }
  }

  try {
    const {
      data: { status }
    } = await api.get("nomes", {
      params: { item, type }
    })

    return model({
      status: status,
      text: status === "Disponivel" ? "" : "Esse dado já está em uso."
    })
  } catch (error) {
    return model({
      status: "Não Disponivel",
      text: "Não foi possível verificar. Tente novamente."
    })
  }
}
