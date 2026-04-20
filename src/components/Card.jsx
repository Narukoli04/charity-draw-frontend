const Card = ({ children, className = '', hover = true, padding = true }) => {
  const hoverClass = hover ? 'hover:shadow-xl' : ''
  const paddingClass = padding ? 'p-6' : ''
  
  return (
    <div className={`bg-white rounded-xl shadow-lg transition-all duration-300 ${hoverClass} ${paddingClass} ${className}`}>
      {children}
    </div>
  )
}

export default Card
