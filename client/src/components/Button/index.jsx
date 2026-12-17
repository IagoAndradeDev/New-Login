export function Button(props) {
  return (
    <div>
      <button
        className="w-full h-12 rounded-lg text-sm bg-[#6a1d97] hover:bg-[#555] active:bg-[#333] disabled:bg-[#888] disabled:cursor-not-allowed cursor-pointer text-white"
        {...props}
      >
        {props.children}
      </button>
    </div>
  )
}
