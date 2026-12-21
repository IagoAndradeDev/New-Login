import { useState } from "react"
import { Link, useNavigate } from "react-router"
import Backgraund from "../../components/Backgraund"
import { Button } from "../../components/Button"
import { Input } from "../../components/Input"
import Titulo from "../../components/Titulo"
import api from "../../services/api"
import { getDisponivel } from "../../utils/getDisponivel"

function Cadastro() {
  const [usuarioTema, setUsuarioTema] = useState({ status: "", text: "" })
  const [emailTema, setEmailTema] = useState({ status: "", text: "" })
  const [senhaTema, setSenhaTema] = useState({ status: "", text: "" })
  const navigate = useNavigate()

  async function salvarDados() {
    const inputUsuario = document.querySelector("#Usuario").value
    const inputEmail = document.querySelector("#Email").value
    const inputSenha = document.querySelector("#Senha").value

    if (!inputUsuario.trim() || !inputEmail.trim() || !inputSenha.trim()) {
      return alert("Você ainda não terminou de preencher os dados necessarios.")
    }

    try {
      const {
        data: { message }
      } = await api.post("/cadastro", {
        nome: inputUsuario,
        email: inputEmail,
        senha: inputSenha
      })
      alert(message)
      navigate("/login", {
        state: {
          usuario: inputUsuario
        }
      })
    } catch (error) {
      alert(error.response.data.message)
    }
  }

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <Backgraund>
        <Titulo>Faça seu cadastro!</Titulo>
        <div className="flex flex-col gap-2">
          <Input
            type="text"
            id="Usuario"
            onBlur={(event) => getDisponivel(event.target.value, "nome", setUsuarioTema)}
            tema={usuarioTema.status}
            placeholder="Usuario"
            model="Usuario"
            required
          ></Input>
          <Input
            type="email"
            id="Email"
            onBlur={(event) => getDisponivel(event.target.value, "email", setEmailTema)}
            tema={emailTema.status}
            placeholder="Email"
            model="Email"
            required
          ></Input>
          <Input
            type="password"
            id="Senha"
            onBlur={(event) => getDisponivel(event.target.value, "senha", setSenhaTema)}
            tema={senhaTema.status}
            placeholder="Senha"
            model="Senha"
            required
            maxLength="20"
          ></Input>
          <h2 className="text-[12px] whitespace-pre-line">
            {senhaTema.text || usuarioTema.text || emailTema.text}
          </h2>
          <Button
            type="submit"
            disabled={
              usuarioTema.status !== "Disponivel" ||
              emailTema.status !== "Disponivel" ||
              senhaTema.status !== "Disponivel"
            }
            onClick={salvarDados}
          >
            Cadastrar
          </Button>
          <div className="flex justify-end mt-2">
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-500 hover:text-blue-600 hover:underline transition-all duration-200 cursor-pointer"
            >
              Acessar minha conta
            </Link>
          </div>
        </div>
      </Backgraund>
    </div>
  )
}

export default Cadastro
