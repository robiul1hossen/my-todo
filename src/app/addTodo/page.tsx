"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const AddTodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!title || !description) {
      alert("Title and Description are required");
      return;
    }
    try {
      const res = await fetch("http://localhost:3000/api/todos", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      if (res.ok) {
        router.push("/");
      } else {
        throw new Error("Failed to create Todo");
      }
    } catch (error) {
      console.log("error from catch", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-4">
      <input
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        className="px-8 py-2 border border-slate-300 focus:outline-none"
        type="text"
        placeholder="Add Todo Title"
      />
      <input
        onChange={(e) => setDescription(e.target.value)}
        value={description}
        className="px-8 py-2 border border-slate-300 focus:outline-none"
        type="text"
        placeholder="Add Todo description"
      />
      <button
        type="submit"
        className="font-medium bg-amber-500 px-6 py-3 rounded-md text-white hover:bg-amber-600 w-fit">
        {" "}
        Add To List
      </button>
    </form>
  );
};

export default AddTodo;
