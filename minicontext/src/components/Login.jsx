import React, { useContext, useState } from "react";
import UserContext from "../context/UserContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => [
    e.preventDefault(),
    setUser({ username, password }),
  ];

  return (
    <div>
      <h2>Login</h2>
      <input
        type="text"
        value={username}
        /*
          2️⃣ e.target kya hota hai?
          👉 e.target = wo input element jisme user type kar raha hai
          Example:
          <input value="Shikhar"> 



          👉 value = input ke andar likha hua text
          So:
          e.target.value === "Shikhar"
          🧠 Golden rule yaad rakho:
          Input ka data hamesha .value me hota hai

        */

        onChange={(e) => setUsername(e.target.value)}
        placeholder="username"
      />
      <input
        type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default Login;
