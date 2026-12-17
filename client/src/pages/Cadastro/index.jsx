import { useState } from "react"
import { useNavigate } from "react-router"
import { Button } from "../../components/Button"
import { Input } from "../../components/Input"
import api from "../../services/api"
import { getDisponivel } from "../../utils/getDisponivel"

function Cadastro() {
  const [usuarioTema, setUsuarioTema] = useState()
  const [emailTema, setEmailTema] = useState()
  const navigate = useNavigate()

  async function salvarDados() {
    const inputUsuario = document.querySelector("#Usuario")
    const inputEmail = document.querySelector("#Email")
    const inputSenha = document.querySelector("#Senha")

    if (inputUsuario.value === "" || inputEmail.value === "" || inputSenha.value === "") {
      return alert("Você ainda não terminou de preencher os dados necessarios.")
    }

    try {
      const {
        data: { message }
      } = await api.post("/users", {
        nome: inputUsuario.value,
        email: inputEmail.value,
        senha: inputSenha.value
      })
      alert(message)
      navigate("/login", {
        state: {
          usuario: inputUsuario.value
        }
      })
    } catch (error) {
      alert(error.response.data.message)
    }
  }

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="p-10 flex flex-col bg-[#eee]">
        <h1>Faça seu cadastro!</h1>
        <div className="flex flex-col gap-2">
          <Input
            type="text"
            id="Usuario"
            onBlur={(event) => getDisponivel(event.target.value, "nome", setUsuarioTema)}
            tema={usuarioTema}
            placeholder="Usuario"
            model="Usuario"
            required
          ></Input>
          <Input
            type="email"
            id="Email"
            onBlur={(event) => getDisponivel(event.target.value, "email", setEmailTema)}
            tema={emailTema}
            placeholder="Email"
            model="Email"
            required
          ></Input>
          <Input
            type="password"
            id="Senha"
            placeholder="Senha"
            model="Senha"
            required
            maxLength="20"
          ></Input>
          <Button
            type="button"
            disabled={usuarioTema !== "Disponivel" || emailTema !== "Disponivel"}
            onClick={salvarDados}
          >
            Confirmar
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Cadastro
