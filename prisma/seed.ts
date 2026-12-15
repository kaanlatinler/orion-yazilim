import 'dotenv/config';
import { prisma } from '../src/lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  const hashedPassword = await bcrypt.hash('Orion2026!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@orionyazilim.com' },
    update: {},
    create: {
      email: 'admin@orionyazilim.com',
      name: 'Kaan Latinler',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: {},
    create: {
      companyName: 'Orion Development',
      tagline: 'İşletmeler İçin Yüksek Performanslı Yazılım Mimarileri',
      email: 'iletisim@orionyazilim.com',
      phone: '+90 555 000 00 00',
      whatsapp: '905550000000',
      address: 'Antalya, Türkiye',
    },
  });

  const demos = [
    {
      title: 'Kaya & Partners — Hukuk Bürosu Platformu',
      slug: 'hukuk-burosu-kurumsal-web',
      category: 'WEB_SYSTEM',
      clientType: 'Hukuk & Danışmanlık',
      summary: 'TBB reklam yönetmeliğine tam uyumlu, editoryal dergi estetiğinde kurumsal hukuk platformu.',
      description: 'Müvekkil güvenini ön plana çıkaran, yüksek tipografik kontrastlı ve hızlı randevu akışına sahip anahtar teslim hukuk bürosu yazılımı.',
      demoUrl: 'https://lawyer-demo-orion.netlify.app',
      coverImage: '/demos/lawyer-preview.jpg',
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      featured: true,
      order: 1,
    },
    {
      title: 'Aura Dental — Diş Kliniği & Randevu Sistemi',
      slug: 'dis-klinigi-web-randevu',
      category: 'WEB_SYSTEM',
      clientType: 'Sağlık & Klinik',
      summary: 'Öncesi/Sonrası vaka modülü, WhatsApp entegrasyonu ve online randevu altyapılı klinik sistemi.',
      description: 'TDB standartlarına uygun, hasta dönüşüm oranını artıran tedavi vitrini ve yönetim panelli klinik web çözümü.',
      demoUrl: 'https://dental-clinic-orion.netlify.app',
      coverImage: '/demos/dental-preview.jpg',
      techStack: ['Next.js', 'TypeScript', 'Prisma', 'MySQL'],
      featured: true,
      order: 2,
    },
    {
      title: 'Orion Menu & POS — Çok Şubeli Restoran SaaS',
      slug: 'orion-menu-restoran-pos',
      category: 'SAAS',
      clientType: 'Gastronomi & Perakende',
      summary: 'Subdomain tabanlı çok kiracılı (multi-tenant) QR menü ve masaüstü/mobil adisyon yönetim sistemi.',
      description: 'Restoran zincirleri ve kafeler için anlık menü güncelleme, masa takibi ve kasa entegrasyonu sunan bulut tabanlı SaaS platformu.',
      demoUrl: '#',
      coverImage: '/demos/pos-preview.jpg',
      techStack: ['Next.js', 'MySQL', 'Prisma', 'WebSockets'],
      featured: true,
      order: 3,
    },
    {
      title: 'Kurumsal Mühendislik & Emlak Yönetim Portalları',
      slug: 'muhendislik-emlak-otomasyon',
      category: 'WEB_SYSTEM',
      clientType: 'İnşaat, Mühendislik & Gayrimenkul',
      summary: 'Özel admin panelli, dinamik portföy ve stok/proje takibi sunan kurumsal iş platformları.',
      description: 'Saha operasyonlarını ve müşteri taleplerini tek merkezden yöneten, SEO uyumlu ve yüksek hızlı kurumsal web uygulamaları.',
      demoUrl: '#',
      coverImage: '/demos/engineering-preview.jpg',
      techStack: ['Next.js', 'Ant Design', 'Prisma', 'MySQL'],
      featured: true,
      order: 4,
    },
  ];

  for (const demo of demos) {
    await prisma.project.upsert({
      where: { slug: demo.slug },
      update: demo,
      create: demo,
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });