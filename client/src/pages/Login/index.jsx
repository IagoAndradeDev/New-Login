import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import { Button } from "../../components/Button"
import { Input } from "../../components/Input"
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
      <div className="p-10 flex flex-col bg-[#eee]">
        <h1>Faça seu login!</h1>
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
          <Link to="/redefinir">Recuperar conta!</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
