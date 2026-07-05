import { createContext, useState, useEffect, useCallback } from "react";
import { getMe } from "./services/auth.api";

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

    const [ user, setUser ] = useState(null)
    const [ loading, setLoading ] = useState(true)

    const handleGetMe = useCallback(async () => {
        console.log("handleGetMe called!");
        setLoading(true)
        const data = await getMe()
        console.log("getMe response:", data);
        setUser(data.user || null)
        setLoading(false)
    }, [])

    useEffect(() => {
        handleGetMe()
    }, [])

    return (
        <AuthContext.Provider value={{ user, setUser, loading, setLoading, handleGetMe }} >
            {children}
        </AuthContext.Provider>
    )

}