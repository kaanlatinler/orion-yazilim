import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updated = await prisma.lead.update({
      where: { id: Number(id) },
      data: {
        status: body.status,
        notes: body.notes,
      },
    });

    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Talep güncellenemedi.' }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.lead.delete({ where: { id: Number(id) } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Talep silinemedi.' }, { status: 500 });
  }
}