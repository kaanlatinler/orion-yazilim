import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, companyName, email, phone, serviceType, budgetRange, message } = body;

    if (!fullName || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Lütfen zorunlu alanları doldurun.' },
        { status: 400 }
      );
    }

    const lead = await prisma.lead.create({
      data: {
        fullName,
        companyName: companyName || null,
        email,
        phone,
        serviceType: serviceType || 'Kurumsal Web',
        budgetRange: budgetRange || null,
        message,
      },
    });

    return NextResponse.json({ success: true, id: lead.id }, { status: 201 });
  } catch (error) {
    console.error('Lead create error:', error);
    return NextResponse.json(
      { error: 'Talebiniz kaydedilirken bir hata oluştu.' },
      { status: 500 }
    );
  }
}