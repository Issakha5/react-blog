import { useState } from "react";
import axios from "axios";

export default function CommentForm({ postId, onAdded }) {
  const [text, setText] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const res = await axios.post(
        `http://localhost:8000/blogs/${postId}/comments`,
        { text },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onAdded(res.data);
      setText("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={submit} className="mt-4">
      <textarea
        className="w-full border rounded-lg px-3 py-2"
        placeholder="Write a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />
      <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg">
        Comment
      </button>
    </form>
  );
}