"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  createdAt: string;
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [sortBy, setSortBy] = useState('createdAt');
  const [orderDir, setOrderDir] = useState('desc');
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/posts?sortBy=${sortBy}&orderDir=${orderDir}`, 
        {
          cache: "no-store",
        }
      );
      if (!res.ok) {
        throw new Error('Failed to fetch posts');
      }
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, [sortBy, orderDir]);

  const handleSort = (newSortBy: string) => {
    if (newSortBy === sortBy) {
      setOrderDir(orderDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setOrderDir('asc');
    }
  };

  return (
    <main className="container mt-4">
      <h1>Blog Posts</h1>
      <Link href="/create" className="btn btn-primary mb-3">
        Create Post
      </Link>
      
      <div className="d-flex gap-2 mb-3">
        <button 
          className="btn btn-outline-secondary btn-sm" 
          onClick={() => handleSort('title')}
        >
          Sort by Title 
          {sortBy === 'title' && (orderDir === 'asc' ? ' ▲' : ' ▼')}
        </button>
        <button 
          className="btn btn-outline-secondary btn-sm" 
          onClick={() => handleSort('createdAt')}
        >
          Sort by Date 
          {sortBy === 'createdAt' && (orderDir === 'asc' ? ' ▲' : ' ▼')}
        </button>
      </div>

      {loading && <p>Loading posts...</p>}
      
      {!loading && posts.length === 0 && <p>No posts yet.</p>}
      
      {!loading && (
        <ul className="list-group">
          {posts.map((post) => (
            <li key={post.id} className="list-group-item">
              <Link href={`/post/${post.id}`} className="fw-bold text-decoration-none">
                {post.title}
              </Link>
              <span className="text-muted float-end">
                {new Date(post.createdAt).toLocaleDateString('id-ID')}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
