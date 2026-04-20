import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Button from './Button'

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              ⛳ Charity Draw
            </span>
          </Link>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <Link to="/results" className="text-gray-700 hover:text-primary-600">
              Results
            </Link>

            {user ? (
              <>
                <Link to="/dashboard" className="text-gray-700 hover:text-primary-600">
                  Dashboard
                </Link>

                {isAdmin && (
                  <Link to="/admin" className="text-gray-700 hover:text-primary-600">
                    Admin
                  </Link>
                )}

                <div className="flex items-center space-x-3">
                  {/* ✅ FIXED */}
                  <span className="text-sm text-gray-600">
                    Hi, {user?.email}
                  </span>

                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">Login</Button>
                </Link>

                <Link to="/signup">
                  <Button variant="primary" size="sm">Sign Up</Button>
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  )
}

export default Navbar
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../hooks/useAuth'
// import Button from './Button'

// const Navbar = () => {
//   const { user, logout, isAdmin } = useAuth()
//   const navigate = useNavigate()

//   const handleLogout = () => {
//     logout()
//     navigate('/')
//   }

//   return (
//     <nav className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           <Link to="/" className="flex items-center space-x-2">
//             <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
//               ⛳ Charity Draw
//             </span>
//           </Link>

//           <div className="flex items-center space-x-4">
//             <Link to="/results" className="text-gray-700 hover:text-primary-600 transition-colors">
//               Results
//             </Link>

//             {user ? (
//               <>
//                 <Link
//                   to="/dashboard"
//                   className="text-gray-700 hover:text-primary-600 transition-colors"
//                 >
//                   Dashboard
//                 </Link>
//                 {isAdmin && (
//                   <Link
//                     to="/admin"
//                     className="text-gray-700 hover:text-primary-600 transition-colors"
//                   >
//                     Admin
//                   </Link>
//                 )}
//                 <div className="flex items-center space-x-3">
//                   <span className="text-sm text-gray-600">Hi, {user.name}</span>
//                   <Button variant="outline" size="sm" onClick={handleLogout}>
//                     Logout
//                   </Button>
//                 </div>
//               </>
//             ) : (
//               <>
//                 <Link to="/login">
//                   <Button variant="ghost" size="sm">
//                     Login
//                   </Button>
//                 </Link>
//                 <Link to="/signup">
//                   <Button variant="primary" size="sm">
//                     Sign Up
//                   </Button>
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   )
// }

// export default Navbar
