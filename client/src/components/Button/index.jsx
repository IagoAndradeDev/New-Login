export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`
        w-full h-10 px-4
        rounded-lg
        bg-[#0360eb] text-white
        text-sm font-semibold
        cursor-pointer
        transition-all duration-200 ease-in-out
        hover:bg-[#024fc5]
        active:scale-[0.98] active:bg-[#0346a8]
        disabled:bg-gray-400
        disabled:cursor-not-allowed
        disabled:active:scale-100
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-blue-500
        focus-visible:ring-offset-2
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
