import api from "../services/api"

export async function getDisponivel(item, type, model) {
  if (!item || !type) {
    return model("")
  }

  const {
    data: { nomeDisponivel }
  } = await api.get("nomes", {
    params: {
      item: item,
      type: type
    }
  })

  model(nomeDisponivel)
}
