import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PublicAPI from "../api";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await PublicAPI.post("auth/signup", form);
      navigate("/login");
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">Create Account</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="username" placeholder="Username" onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg" required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg" required />
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Signup
        </button>
      </form>
    </div>
  );
}