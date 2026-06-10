import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Post() {
  const { id } = useParams();

  const [post, setPost] = useState<any>(null);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<any[]>([]);
  const [likesCount, setLikesCount] = useState(0);

 useEffect(() => {
  fetchPost();
  fetchComments();
  fetchLikes();
}, []);

  async function fetchPost() {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error(error);
      return;
    }

    setPost(data);
  }

  async function fetchComments() {
    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", id)
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(error);
      return;
    }

    setComments(data || []);
  }

  async function addComment() {
    if (!comment.trim()) {
      alert("Please enter a comment");
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login");
      return;
    }

    const { error } = await supabase
      .from("comments")
      .insert({
        post_id: id,
        user_id: user.id,
        content: comment,
      });

    if (error) {
      alert(error.message);
      return;
    }

    setComment("");
    fetchComments();
  }

  async function fetchLikes() {
  const { count } = await supabase
    .from("likes")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("post_id", id);

  setLikesCount(count || 0);
}

async function likePost() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  await supabase.from("likes").insert({
    post_id: id,
    user_id: user?.id,
  });

  fetchLikes();
}

  if (!post) {
    return <p>Loading...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{post.title}</h1>
      <p>
        {Math.ceil(
           post.content.split(" ").length / 200
        )}{" "}
        min read
      </p>

      <p>{post.content}</p>

      <hr />
      <p>Likes: {likesCount}</p>

      <button onClick={likePost}>
       Like Post
      </button>

      <hr />
      <h2>Comments</h2>

      <textarea
        rows={4}
        cols={50}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write a comment..."
      />

      <br />
      <br />

      <button onClick={addComment}>
        Add Comment
      </button>

      <hr />

      {comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        comments.map((c) => (
          <div
            key={c.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <p>{c.content}</p>
          </div>
        ))
      )}
    </div>
  );
}