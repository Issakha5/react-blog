import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import CommentList from "../components/CommentList";
import CommentForm from "../components/CommentForm";
import LikeButton from "../components/LikeButton";
import PublicAPI from "../api";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  const fetchPost = async () => {
    const res = await PublicAPI.get(`posts/${id}`);
    setPost(res.data);

    const comm = await PublicAPI.get(`posts/${id}/comments`);
    setComments(comm.data);
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  if (!post) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      {post.image_url && (
        <img
          src={post.image_url}
          alt="Post"
          className="rounded-lg mb-6 max-h-80 object-cover w-full"
        />
      )}
      
      <h1 className="text-3xl font-bold text-blue-600 mb-4">{post.title}</h1>
      <p className="text-gray-800">{post.content}</p>

      {/* Like Button */}
      <LikeButton postId={id} initialLikes={post.likes} />

      {/* Comments */}
      <h2 className="text-xl mt-8 font-semibold">Comments</h2>

      <CommentForm postId={id} onAdded={(c) => setComments([c, ...comments])} />
      <CommentList comments={comments} />
    </div>
  );
}