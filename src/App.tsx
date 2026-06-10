import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { useEffect, useState } from "react";

import { supabase } from "./lib/supabase";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";


import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";

import Post from "./pages/Post";



function App() {
 const [user, setUser] = useState<any>(undefined);

 useEffect(() => {
  supabase.auth.getUser().then(({ data }) => {
    console.log("CURRENT USER:", data.user);
    setUser(data.user);
  });

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      console.log("AUTH EVENT:", session?.user);
      setUser(session?.user ?? null);
    }
  );

  return () => subscription.unsubscribe();
}, []);

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute user={user}>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-post"
          element={
            <ProtectedRoute user={user}>
              <CreatePost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/create"
          element={
            <ProtectedRoute user={user}>
              <CreatePost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/post/:id"
          element={<Post />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;