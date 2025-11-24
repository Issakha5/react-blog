import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import ImageUploader from "../components/ImageUploader";
import PublicAPI from "../api";

export default function PostCreate() {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);

  const handleCreate = async (data) => {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("content", data.content);
    if (image) formData.append("image", image)

    try {
      await PublicAPI.post("/posts/", formData);
      navigate("/");
    } catch (error) {
      alert("Failed to create post.");
    }
  };

  return (
    <div className="mt-20">
      <h1 className="text-2xl font-bold text-center mb-6">Create a New Post</h1>
      <PostForm onSubmit={handleCreate} />
    </div>
  );
}