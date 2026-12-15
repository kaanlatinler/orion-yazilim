import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
  });
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const created = await prisma.project.create({
      data: {
        title: body.title,
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        category: body.category,
        clientType: body.clientType,
        summary: body.summary,
        description: body.description || body.summary,
        demoUrl: body.demoUrl || null,
        coverImage: body.coverImage || '/demos/default.jpg',
        techStack: body.techStack || ['Next.js', 'MySQL', 'Prisma'],
        featured: Boolean(body.featured),
        order: Number(body.order) || 0,
      },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error('Create project error:', error);
    return NextResponse.json({ error: 'Proje oluşturulamadı.' }, { status: 500 });
  }
}