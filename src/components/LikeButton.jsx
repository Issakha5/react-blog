import { useState } from "react";
import axios from "axios";

export default function LikeButton({ postId, initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    try {
      const res = await axios.post(`http://localhost:8000/blogs/${postId}/like`);
      setLikes(res.data.likes);
      setLiked(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={liked}
      className={`mt-4 px-4 py-2 rounded-lg text-white ${
        liked ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      👍 {likes}
    </button>
  );
}