import { useState } from "react"
import { useNavigate, useParams } from "react-router"
import Backgraund from "../../components/Backgraund"
import { Button } from "../../components/Button"
import { Input } from "../../components/Input"
import Titulo from "../../components/Titulo"
import api from "../../services/api"
import { getDisponivel } from "../../utils/getDisponivel"

function Senha() {
  const [senhaTema, setSenhaTema] = useState({ status: "", text: "" })
  const [senhaRepTema, setSenhaRepTema] = useState({ status: "", text: "" })

  const navigate = useNavigate()

  const inputSenha = document.querySelector("#Senha")

  const { key } = useParams()

  async function redefinirSenha() {
    try {
      const { data } = await api.post("/senha", {
        key,
        senha: inputSenha.value.trim()
      })

      alert(data.message)

      navigate("/login")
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
            type="password"
            id="Senha"
            onBlur={(event) => getDisponivel(event.target.value, "senha", setSenhaTema)}
            tema={senhaTema.status}
            placeholder="Senha"
            model="Senha"
            required
            maxLength="20"
          ></Input>
          <Input
            type="password"
            id="SenhaRep"
            onBlur={(event) =>
              getDisponivel(
                event.target.value,
                "senha-repetida",
                setSenhaRepTema,
                inputSenha.value.trim()
              )
            }
            tema={senhaRepTema.status}
            placeholder="Repita a senha"
            model="Senha"
            required
            maxLength="20"
          ></Input>
          <h2 className="text-[12px] whitespace-pre-line">{senhaTema.text}</h2>
          <Button
            type="submit"
            disabled={senhaTema.status !== "Disponivel" || senhaRepTema.status !== "Disponivel"}
            onClick={redefinirSenha}
          >
            Trocar senha
          </Button>
        </div>
      </Backgraund>
    </div>
  )
}

export default Senha
