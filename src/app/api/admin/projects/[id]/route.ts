import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updated = await prisma.project.update({
      where: { id: Number(id) },
      data: {
        title: body.title,
        category: body.category,
        clientType: body.clientType,
        summary: body.summary,
        description: body.description,
        coverImage: body.coverImage,
        demoUrl: body.demoUrl || null,
        techStack: body.techStack,
        featured: Boolean(body.featured),
        order: Number(body.order) || 0,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Update project error:', error);
    return NextResponse.json({ error: 'Proje güncellenemedi.' }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.project.delete({ where: { id: Number(id) } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Proje silinemedi.' }, { status: 500 });
  }
}