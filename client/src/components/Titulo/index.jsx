function Titulo({ children, className = "", ...props }) {
  return (
    <h1 className={`pb-4 text-xl font-bold  text-gray-800 ${className}`} {...props}>
      {children}
    </h1>
  )
}

export default Titulo
