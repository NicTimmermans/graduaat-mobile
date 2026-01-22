import {register as registerApi, signIn as signInApi} from '@/api/vercel'
import {deleteToken, getToken, saveToken} from '@/utils/authStorage'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import React, {createContext, useContext, useEffect, useState} from 'react'

type Credentials = {
  email: string
  password: string
}
type RegisterCredentials = {
  email: string
  password: string
  passwordConfirmation: string
  username: string
}

type AuthContextType = {
  isAuthenticated: boolean
  authChecked: boolean
  login: (credentials: Credentials) => Promise<void>
  register: (credentials: RegisterCredentials) => Promise<void>
  logout: () => Promise<void>
  error?: string
  isPending: boolean
  isRegisterPending: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authChecked, setAuthChecked] = useState(false)
  const [error, setError] = useState<string | undefined>()

  const queryClient = useQueryClient()

  const {mutateAsync: signInMutation, isPending} = useMutation({
    mutationFn: ({email, password}: Credentials) => signInApi(email, password),
    onError: (err: any) => {
      setError(err?.message ?? 'Login failed')
    },
    onSuccess: async data => {
      await saveToken(data.jwt)
      setIsAuthenticated(true)
      setError(undefined)
    },
  })
  const {mutateAsync: registerMutation, isPending: isRegisterPending} = useMutation({
    mutationFn: ({email, password, passwordConfirmation, username}: RegisterCredentials) =>
      registerApi(email, password, passwordConfirmation, username),
    onError: (err: any) => {
      setError(err?.message ?? 'register failed')
    },
    onSuccess: async data => {
      await saveToken(data.jwt)
      setIsAuthenticated(true)
      setError(undefined)
    },
  })

  useEffect(() => {
    ;(async () => {
      const token = await getToken()
      setIsAuthenticated(!!token)
      setAuthChecked(true)
    })()
  }, [])

  const login = async (credentials: Credentials) => {
    await signInMutation(credentials)
  }
  const register = async (credentials: RegisterCredentials) => {
    await registerMutation(credentials)
  }

  const logout = async () => {
    await deleteToken()
    queryClient.clear()
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider
      value={{isAuthenticated, authChecked, login, register, logout, error, isPending, isRegisterPending}}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
