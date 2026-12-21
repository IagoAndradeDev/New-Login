import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import Backgraund from "../../components/Backgraund"
import { Button } from "../../components/Button"
import { Input } from "../../components/Input"
import Titulo from "../../components/Titulo"
import api from "../../services/api"

function Login() {
  const location = useLocation()
  const [usuario, setUsuario] = useState(location.state?.usuario || "")
  const navigate = useNavigate()

  async function acessarUsuario() {
    const inputUsuario = document.querySelector("#Usuario").value
    const inputSenha = document.querySelector("#Senha").value

    if (!inputUsuario.trim() || !inputSenha.trim()) {
      return alert("Você ainda não terminou de preencher os dados necessarios.")
    }

    try {
      const {
        data: { message }
      } = await api.post("/login", {
        nome: inputUsuario,
        senha: inputSenha
      })
      alert(message)
    } catch (error) {
      alert(error.response.data.message)
    }
  }

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <Backgraund>
        <Titulo>Faça seu login!</Titulo>
        <div className="flex flex-col gap-2">
          <Input
            type="text"
            id="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="Usuario"
            model="Usuario"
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
          <Button type="submit" onClick={acessarUsuario}>
            Confirmar
          </Button>
          <Button type="button" onClick={() => navigate("/cadastro")}>
            Voltar
          </Button>
          <div className="flex justify-end mt-2">
            <Link
              to="/redefinir"
              className="text-sm font-semibold text-gray-500 hover:text-blue-600 hover:underline transition-all duration-200 cursor-pointer"
            >
              Esqueceu sua senha?
            </Link>
          </div>
        </div>
      </Backgraund>
    </div>
  )
}

export default Login
