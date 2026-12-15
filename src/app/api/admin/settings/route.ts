import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const updated = await prisma.siteSetting.upsert({
      where: { id: 1 },
      update: {
        companyName: body.companyName,
        tagline: body.tagline,
        email: body.email,
        phone: body.phone,
        whatsapp: body.whatsapp,
        address: body.address,
      },
      create: {
        id: 1,
        companyName: body.companyName,
        tagline: body.tagline,
        email: body.email,
        phone: body.phone,
        whatsapp: body.whatsapp,
        address: body.address,
      },
    });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Ayarlar kaydedilemedi.' }, { status: 500 });
  }
}