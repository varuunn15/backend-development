import { login, register, logout } from "../services/auth.api";
import { useContext } from "react";
import { AuthContext } from "../auth.context";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading, handleGetMe } = context

    async function handleRegister({ username, email, password }) {
        setLoading(true)
        const data = await register({ username, email, password })
        if (data && data.user) {
            setUser(data.user)
            setLoading(false)
            return true
        }
        setUser(null)
        setLoading(false)
        return false
    }

    async function handleLogin({ username, email, password }) {
        setLoading(true)
        const data = await login({ username, email, password })
        if (data && data.user) {
            setUser(data.user)
            setLoading(false)
            return true
        }
        setUser(null)
        setLoading(false)
        return false
    }

    async function handleLogout() {
        setLoading(true)
        await logout()
        setUser(null)
        setLoading(false)
    }

    return ({
        user, loading, handleRegister, handleLogin, handleLogout, handleGetMe
    })
}