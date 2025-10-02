import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../store/store";

type User = { id: string; name: string; roles?: string[] } | null;

export default function Login() {
  const [name, setNameField] = useState("");
  const dispatch = useDispatch();

  const login = () => {
    const u: User = { id: "u_" + Date.now(), name, roles: ["user"] };
    dispatch(setUser(u) as any);
    alert(`Logged in as ${name}`);
  };

  return (
    <div>
      <h3>Login (Auth App)</h3>
      <input value={name} onChange={(e) => setNameField(e.target.value)} placeholder="Your name" />
      <button onClick={login} style={{ marginLeft: 8 }}>
        Login
      </button>
    </div>
  );
}
