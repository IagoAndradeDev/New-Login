import { Button } from "../../components/Button"
import { Input } from "../../components/input"
import api from "../../services/api"


function Login(){

    async function acessarUsuario(){
        const inputUsuario = document.querySelector("#Usuario").value
        const inputSenha = document.querySelector("#Senha").value

        if (inputUsuario === "" || inputSenha === "") {
        return alert("Não foi possivel finalizar seu login!")
        }
        
        try {
            const {
                data: { message }
            } = await api.get("/users", {
                params :{
                    nome: inputUsuario,
                    senha: inputSenha
                }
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
            <Input type="text" id="Usuario" placeholder="Usuario" model="Usuario" required ></Input>
            <Input type="password" id="Senha" placeholder="Senha" model="Senha" required maxLength="20" ></Input>
            <Button type="button" onClick={acessarUsuario}>Entrar</Button>
            </div>
        </div>
    </div>
    )
}

export default Login