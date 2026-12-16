export function Button(props){
    return (
        <div>
            <button className="w-full h-12 rounded-lg text-sm bg-[#888] hover:bg-[#555] active:bg-[#333] cursor-pointer text-white"{...props}>{props.children}</button>
        </div>
    )
}