import React from "react";

import Login from "./components/Login";
import UserProfile from "./components/UserProfile";
import { Provider } from "react-redux";
import { store } from "./store/store";

export default function StandaloneApp() {
  return (
    <Provider store={store}>
      <div style={{ padding: 12 }}>
        <h2>Auth App (Standalone)</h2>
        <Login />
        <hr />
        <UserProfile />
      </div>
    </Provider>
  );
}
