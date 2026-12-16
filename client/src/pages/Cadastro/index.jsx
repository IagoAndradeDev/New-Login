import { Button } from "../../components/Button"
import { Input } from "../../components/input"
import api from "../../services/api"


function Cadastro() {
  async function salvarDados() {
    const inputUsuario = document.querySelector("#Usuario").value
    const inputEmail = document.querySelector("#Email").value
    const inputSenha = document.querySelector("#Senha").value


    if (inputUsuario === "" || inputEmail === "" || inputSenha === "") {
      return alert("Não foi possivel finalizar seu cadastro!")
    }

    try {
      const {
        data: { message }
      } = await api.post("/users", {
        nome: inputUsuario,
        email: inputEmail,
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
        <h1>Faça seu cadastro!</h1>
        <div className="flex flex-col gap-2">
          <Input type="text" id="Usuario" placeholder="Usuario" model="Usuario" required ></Input>
          <Input type="email" id="Email" placeholder="Email" model="Email" required ></Input>
          <Input type="password" id="Senha" placeholder="Senha" model="Senha" required maxLength="20" ></Input>
          <Button type="button" onClick={salvarDados} >Confirmar</Button>
        </div>
      </div>
    </div>
  )
}

export default Cadastro
