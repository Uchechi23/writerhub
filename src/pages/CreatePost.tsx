import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("published");
  const [tags, setTags] = useState("");

  async function handleCreatePost() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Login required");
      return;
    }

   const { error } = await supabase
  .from("posts")
  .insert({
    title,
    content,
    author_id: user.id,
    status,
    tags: tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
   });

    if (error) {
      alert(error.message);
    } else {
      alert("Post created!");
      setTitle("");
      setContent("");
    }
  }



  return (
    <div>
      <h1>Create Post</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

    <select
      value={status}
      onChange={(e) => setStatus(e.target.value)}
    >
      <option value="draft">
        Draft
      </option>

      <option value="published">
        Published
      </option>
        </select>

<br />
<br />

    <input
    placeholder="Tags (politics,economics,technology)"
    value={tags}
    onChange={(e) =>
      setTags(e.target.value)
    }
    />

<br />
<br />
      <textarea
        placeholder="Content"
        rows={10}
        cols={50}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleCreatePost}>
        Publish
      </button>
    </div>
  );
}