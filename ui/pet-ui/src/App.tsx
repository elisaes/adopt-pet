import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { HomePage } from "./pages/HomePage";
import { PetDetailsPage } from "./pages/PetDetailsPage";
import { UserProvider } from "./context/UserContext";
import { RegisterPage } from "./pages/RegisterPage";
import { UserPage } from "./pages/UserPage";
import { UserPetsPage } from "./pages/UserPetsPage";
import { LoginPage } from "./pages/LoginPage";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <>
      <UserProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/pets/:petId" element={<PetDetailsPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/user" element={<UserPage />} />
            <Route path="/user/myPets" element={<UserPetsPage />} />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </>
  );
}

export default App;
