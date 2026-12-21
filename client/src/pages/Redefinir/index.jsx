import { useState } from "react"
import { useNavigate } from "react-router"
import Backgraund from "../../components/Backgraund"
import { Button } from "../../components/Button"
import { Input } from "../../components/Input"
import Titulo from "../../components/Titulo"
import api from "../../services/api"

function Redefinir() {
  const [emailTema, setEmailTema] = useState({ status: true, text: "" })
  const [codigoTema, setCodigoTema] = useState({ status: true, text: "" })

  const navigate = useNavigate()

  async function redefinirUsuario() {
    const inputEmail = document.querySelector("#Email").value
    const inputCodigo = document.querySelector("#Codigo").value

    if (!inputEmail.trim()) {
      return alert("Você ainda não terminou de preencher os dados necessarios.")
    }

    try {
      const {
        data: { message, status }
      } = await api.post("/redefinir", {
        email: inputEmail
      })
      setEmailTema({ status: status })

      alert(message)
    } catch (error) {
      alert(error.response.data.message)
    }
  }

  async function verificarCodigo() {
    const inputEmail = document.querySelector("#Email").value
    const inputCodigo = document.querySelector("#Codigo").value
    try {
      const { data } = await api.post("/verificar-codigo", {
        email: inputEmail,
        codigo: inputCodigo
      })

      alert(data.message)
      if (data.status === "Disponivel") {
        navigate(`/nova-senha/${data.key}`)
      }
    } catch (error) {
      alert(error.response.data.message)
    }
  }

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <Backgraund>
        <Titulo>Recupere sua senha!</Titulo>
        <div className="flex flex-col gap-2">
          <Input
            type="email"
            id="Email"
            placeholder="Email"
            model="Email"
            required
            onChange={() => setEmailTema(false)}
          ></Input>
          <Input
            type="text"
            id="Codigo"
            placeholder="Codigo"
            model="Usuario"
            required
            onChange={() => setCodigoTema(false)}
          ></Input>
          <Button type="submit" onClick={redefinirUsuario} disabled={emailTema.status}>
            Enviar código
          </Button>
          <Button type="submit" onClick={verificarCodigo} disabled={codigoTema.status}>
            Verificar código
          </Button>
          <Button type="button" onClick={() => navigate("/login")}>
            Voltar
          </Button>
        </div>
      </Backgraund>
    </div>
  )
}

export default Redefinir
