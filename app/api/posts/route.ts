import { prisma } from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server"; 

export async function GET(request: NextRequest) { 
  try {
    const searchParams = request.nextUrl.searchParams;
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const orderDir = searchParams.get('orderDir') || 'desc';
    const orderBy = { [sortBy]: orderDir };
    const posts = await prisma.post.findMany({
      orderBy: orderBy, 
    });
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const { title, content } = await request.json();
  const newPost = await prisma.post.create({
    data: {
      title,
      content,
    },
  });
  return NextResponse.json(newPost, { status: 201 });
}