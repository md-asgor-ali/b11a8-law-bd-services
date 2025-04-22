import React from "react";
import { useLoaderData } from "react-router"; // use "react-router-dom" not "react-router"

const Blogs = () => {
  const blogs = useLoaderData();
  console.log(blogs);

  return (
    <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold text-center pb-6">Blogs</h1>
        <p className="text-center text-gray-400 pb-8">Let's explore some basic concept that will make you a good developer</p>
      {blogs.map((blog) => (
        <div key={blog.id} className="mb-6 bg-white p-4 rounded shadow">
          <h2 className="text-xl font-bold text-gray-800 pb-4 border-b border-dashed border-gray-300">{blog.title}</h2>
          <p className="text-gray-600 mt-2">{blog.content}</p>
        </div>
      ))}
    </div>
  );
};

export default Blogs;

