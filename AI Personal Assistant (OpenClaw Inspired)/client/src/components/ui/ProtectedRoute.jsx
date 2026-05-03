// import React from "react"
// import { Navigate } from "react-router-dom"
// import useAuthStore from "../../context/AuthContext"

// const ProtectedRoute = ({ children }) => {

// const { token } = useAuthStore()

// if (!token) {

// return <Navigate to="/login" replace />

// }

// return children

// }

// export default ProtectedRoute




import React from "react"
import { Navigate } from "react-router-dom"
import useAuthStore from "../../context/AuthContext"

const ProtectedRoute = ({ children }) => {

const { token } = useAuthStore()

if (!token) {

return <Navigate to="/login" replace />

}

return (

<>
{children}
</>

)

}

export default ProtectedRoute