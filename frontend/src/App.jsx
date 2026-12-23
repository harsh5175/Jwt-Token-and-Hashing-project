import { useState } from "react";
import Register from "./Register";
import Login from "./Login";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return showLogin ? (
    <Login onSwitchToRegister={() => setShowLogin(false)} />
  ) : (
    <Register onSwitchToLogin={() => setShowLogin(true)} />
  );
}

export default App;