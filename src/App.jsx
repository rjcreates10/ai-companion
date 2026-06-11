import { useState, useEffect } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import CharacterSelect from "./CharacterSelect";
import Chat from "./Chat";
import Login from "./Login";
import Signup from "./Signup";
import { getMe } from "./api";
import "./App.css";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function App() {
  const [user, setUser] = useState(null);
  const [character, setCharacter] = useState(null);
  const [authPage, setAuthPage] = useState("login");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      getMe()
        .then((data) => setUser(data.user))
        .catch(() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setCharacter(null);
  }

  if (loading) return null;

  if (!user) {
    return (
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <div className="app">
          {authPage === "signup" ? (
            <Signup onAuth={setUser} onSwitch={() => setAuthPage("login")} />
          ) : (
            <Login onAuth={setUser} onSwitch={() => setAuthPage("signup")} />
          )}
        </div>
      </GoogleOAuthProvider>
    );
  }

  return (
    <div className="app">
      {!character ? (
        <CharacterSelect onSelect={setCharacter} onLogout={handleLogout} user={user} />
      ) : (
        <Chat
          character={character}
          user={user}
          onBack={() => setCharacter(null)}
        />
      )}
    </div>
  );
}

export default App;
