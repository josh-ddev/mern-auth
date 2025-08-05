import {BrowserRouter, Routes,Route} from "react-router-dom"
import HomePage from "./pages/home"
import AboutPage from "./pages/about"
import SigninPage from "./pages/signin"
import SignupPage from "./pages/signup"
import ProfilePage from "./pages/profile"
import Header from "./components/Header"

function App() {
  return (
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/about" element={<AboutPage/>}/>
      <Route path="/sign-in" element={<SigninPage/>}/>
      <Route path="/sign-up" element={<SignupPage/>}/>
      <Route path="/profile" element={<ProfilePage/>}/>
    </Routes>
      
    </BrowserRouter>
  )
}

export default App
