import './App.css'
import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import Feed from "./pages/FeedPage.jsx";
import Layout from "./components/Layout.jsx";
import Profile from "./pages/ProfilePage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import ExplorePage from "./pages/ExplorePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

function App() {

  return (
      <BrowserRouter>
          <Routes>
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />

              <Route
                  element={
                      <ProtectedRoute>
                          <Layout />
                      </ProtectedRoute>
                  }
              >
                  <Route path="/feed" element={<Feed />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/chats" element={<ChatPage />} />
                  <Route path="/explore" element={<ExplorePage />} />
              </Route>
              <Route path="/" element={<LandingPage />} />
              <Route path="*" element={<NotFoundPage />} />
          </Routes>
      </BrowserRouter>
  )
}

export default App
