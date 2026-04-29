import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import api from '../api/client'
import type { AdminSession } from '../types'

interface AuthContextType {
    session: AdminSession | null
    loading: boolean
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({children}: { children: ReactNode}) {
    const [session, setSession] = useState<AdminSession | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        checkSession()
    }, [])

    async function checkSession() {
        try {
            const res = await api.get('/auth/session')
            setSession(res.data.data)
        } catch {
            setSession({ authenticated: false})
        } finally {
            setLoading(false)
        }
    }

    async function login(email: string, password: string) {
        await api.post('/auth/login', {email, password})
        await checkSession()
    }

    async function logout(){
        await api.post('/auth/logout')
        setSession({authenticated: false})
    }

    return (
        <AuthContext.Provider value={{ session, loading, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if(!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }

    return context
}