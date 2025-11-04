'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'react-toastify';

type Post = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  author: string | null;
};

export default function PostDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    if (id) {
      fetch(`/api/posts/${id}`).then(async (res) => {
        if (res.status === 404) router.push('/not-found');
        else setPost(await res.json());
      });
    }
  }, [id, router]);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this post?")) {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      toast.success("Post deleted successfully!");
      router.push('/');
    }
  };

  if (!post) return <p className="container mt-4">Loading...</p>;

  return (
    <main className="container mt-4">
      <h1>{post.title}</h1>
      <div className="text-muted mb-2">
        By {post.author || "Unknown"} on {new Date(post.createdAt).toLocaleDateString('id-ID')}
      </div>
      
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
      
      <div className="mt-4">
        <Link href={`/edit/${post.id}`} className="btn btn-warning me-2">
          Edit
        </Link>
        <button onClick={handleDelete} className="btn btn-danger me-2">
          Delete
        </button>
        <Link href="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

