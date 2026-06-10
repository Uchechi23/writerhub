import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    setUser(user);

    if (!user) return;

    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("author_id", user.id)
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(error);
      return;
    }

    setPosts(data || []);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  return (
    <div style={{ padding: "20px" }}>
      <div>
        <a href="/">Home</a>

        {" | "}

        <a href="/create">Create Post</a>

        {" | "}

        <a href="/profile">Profile</a>
      </div>

      <hr />

      <h1>Profile</h1>

      <p>
        <strong>Email:</strong>{" "}
        {user?.email}
      </p>

      <h2>My Posts</h2>

      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{post.title}</h3>

            <p>
              {post.content.slice(0, 100)}
              ...
            </p>
          </div>
        ))
      )}

      <br />

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}