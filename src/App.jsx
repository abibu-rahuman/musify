import React from 'react'
import { RouterProvider } from 'react-router-dom'

import AuthContex from './Context/AuthContext'
import { Mymap } from './Routes/Map'


const App = () => {
  return (
   <>
   <AuthContex>
     <RouterProvider router={Mymap}/>
   </AuthContex>
   </>
  )
}

export default App