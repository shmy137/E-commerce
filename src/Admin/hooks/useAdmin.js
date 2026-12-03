import React, { useContext } from 'react'
import {AuthAdminContext} from '../context/AuthAdminContext'

function useAdmin() {
  const context = useContext(AuthAdminContext)

  if(!context){
    throw new Error("useAdminAuth must be used inside AdminAuthProvider")
  }
  return context;
}

export default useAdmin
