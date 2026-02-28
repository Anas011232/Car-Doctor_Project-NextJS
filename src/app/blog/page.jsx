"use client";
import React from "react";

export default function BlogPage() {
  // Example blog posts
  const blogs = [
    {
      id: 1,
      title: "5 Tips to Maintain Your Car Engine",
      date: "March 1, 2026",
      snippet:
        "Learn how to keep your car engine running smoothly with these essential maintenance tips.",
    },
    {
      id: 2,
      title: "How to Choose the Right Car Service Center",
      date: "February 25, 2026",
      snippet:
        "Choosing a reliable service center can save you time, money, and stress. Here’s what to look for.",
    },
    {
      id: 3,
      title: "Top 10 Car Safety Tips Every Driver Should Know",
      date: "February 20, 2026",
      snippet:
        "Safety first! Follow these simple tips to ensure you and your passengers stay safe on the road.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <h1 className="text-4xl font-bold text-primary text-center mb-8">
        Our Blog
      </h1>

      <div className="grid md:grid-cols-2 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="p-6 bg-base-100 rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold text-secondary mb-2">
              {blog.title}
            </h2>
            <p className="text-sm text-gray-500 mb-4">{blog.date}</p>
            <p className="text-gray-600">{blog.snippet}</p>
            
          </div>
        ))}
      </div>
    </div>
  );
}