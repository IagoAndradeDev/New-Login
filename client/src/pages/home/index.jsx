import api from "../../services/api"

function Home() {
  async function pegarDados() {
    const inputUsuario = document.querySelector("#Usuario").value
    const inputEmail = document.querySelector("#Email").value
    const inputSenha = document.querySelector("#Senha").value

    if (inputUsuario === "" || inputEmail === "" || inputSenha === "") {
      return alert("Não foi possivel finalizar seu login!")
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
    <div className="w-screen h-screen flex items-center">
      <form id="formLogin" className="w-100 h-70 bg-[#f0f0f0] flex flex-col">
        <h1>Faça seu cadastro!</h1>
        <div className="flex flex-col gap-2">
          <input type="text" id="Usuario" placeholder="Usuario" required />
          <input type="email" id="Email" placeholder="Email" required />
          <input type="password" id="Senha" placeholder="Senha" required />
          <button type="button" onClick={pegarDados} className="bg-blue-600">
            Confirmar
          </button>
        </div>
      </form>
    </div>
  )
}

export default Home
