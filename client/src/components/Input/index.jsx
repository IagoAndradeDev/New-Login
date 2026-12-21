import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

import { FaUser } from "react-icons/fa"
import { MdOutlineMail } from "react-icons/md"
import { RiLockPasswordFill } from "react-icons/ri"

export function Input(props) {
  const [mostrarSenha, setMostrarSenha] = useState(false)

  const tipoInput = props.type === "password" && mostrarSenha ? "text" : props.type

  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
        {props.type === "text" && <FaUser size={15} />}
        {props.type === "email" && <MdOutlineMail size={15} />}
        {props.type === "password" && <RiLockPasswordFill size={15} />}
      </div>

      <input
        {...props}
        type={tipoInput}
        className={`w-full h-10 pl-11 ${
          props.type === "password" ? "pr-12" : "pr-4"
        } text-sm rounded-lg ${
          props.tema === "Disponivel"
            ? "border-green-500"
            : props.tema === "Não Disponivel"
              ? "border-red-500"
              : "border-[#ddd]"
        } border`}
        onInput={(e) => {
          e.target.value =
            props.model === "Usuario"
              ? e.target.value.replace(/[^a-zA-Z0-9]/g, "")
              : props.model === "Email"
                ? e.target.value.replace(/[^a-zA-Z0-9.@]/g, "")
                : props.model === "Senha"
                  ? e.target.value.replace(/[^a-zA-Z0-9.@_{};/?!#%*&-]/g, "")
                  : e.target.value
        }}
      />

      {props.type === "password" && (
        <button
          type="button"
          onClick={() => setMostrarSenha(!mostrarSenha)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
        >
          {mostrarSenha ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}
    </div>
  )
}
