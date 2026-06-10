import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [posts, setPosts] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(error);
      return;
    }

    setPosts(data || []);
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

      <h1>WriterHub Feed</h1>

      <input
        placeholder="Search posts..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <br />
      <br />

      {posts
        .filter((post) =>
          post.title
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .map((post) => (
          <div
            key={post.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <a
              href={`/post/${post.id}`}
              style={{
                textDecoration: "none",
              }}
            >
              <h2>{post.title}</h2>
            </a>

            <p>
              {post.content.slice(0, 100)}
              ...
            </p>
          </div>
        ))}
    </div>
  );
}