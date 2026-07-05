import { RouterProvider } from "react-router"
import { router } from "./app.routes"
import "./features/shared/styles/global.css"
import { AuthProvider } from "./features/auth/auth.context"
import { SongContextProvider } from "./features/Home/song.context"

function App() {

  return (
    <AuthProvider>
      <SongContextProvider>
        <RouterProvider router={router} />
      </SongContextProvider>
    </AuthProvider>
  )
}

export default App