export function Input(props){


    return (
        <div>
            <input className="w-full h-12 pl-5 rounded-lg text-sm bg-[#ddd] border border-[#aaa]" {...props} 
            onInput={(e) => {e.target.value = 
            props.model === "Usuario" ? e.target.value.replace(/[^a-zA-Z0-9]/g, "") 
            : props.model === "Email" ? e.target.value.replace(/[^a-zA-Z0-9.@]/g, "") 
            : props.model === "Senha" ? e.target.value.replace(/[^a-zA-Z0-9.@_{};/?!#%*&-]/g, "") 
            : e.target.value}}/>
        </div>
    )
}


