import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // ─── SEED ADMIN USER ──────────────────────────────────────
  const adminEmail = 'admin@mundialpro.com';

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail }
  });

  if (existingAdmin) {
    console.log('El usuario admin ya existe. Asegurando el rol ADMIN...');
    if (existingAdmin.role !== 'ADMIN') {
      await prisma.user.update({
        where: { email: adminEmail },
        data: { role: 'ADMIN' }
      });
      console.log('✅ Rol actualizado a ADMIN.');
    }
  } else {
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await prisma.user.create({
      data: {
        name: 'Administrador',
        email: adminEmail,
        password: hashedPassword,
        role: 'ADMIN',
      },
    });

    console.log('✅ Usuario ADMIN creado exitosamente:');
    console.log('Correo: admin@mundialpro.com');
    console.log('Contraseña: admin123');
  }

  // ─── SEED TEAMS (World Cup 2026) ──────────────────────────
  const teams = [
    // Group A
    { name: 'México', flag: '🇲🇽', group: 'A' },
    { name: 'Estados Unidos', flag: '🇺🇸', group: 'A' },
    { name: 'Canadá', flag: '🇨🇦', group: 'A' },
    { name: 'Bolivia', flag: '🇧🇴', group: 'A' },
    // Group B
    { name: 'Argentina', flag: '🇦🇷', group: 'B' },
    { name: 'Colombia', flag: '🇨🇴', group: 'B' },
    { name: 'Egipto', flag: '🇪🇬', group: 'B' },
    { name: 'Uzbekistán', flag: '🇺🇿', group: 'B' },
    // Group C
    { name: 'Brasil', flag: '🇧🇷', group: 'C' },
    { name: 'Japón', flag: '🇯🇵', group: 'C' },
    { name: 'Turquía', flag: '🇹🇷', group: 'C' },
    { name: 'China', flag: '🇨🇳', group: 'C' },
    // Group D
    { name: 'Francia', flag: '🇫🇷', group: 'D' },
    { name: 'Australia', flag: '🇦🇺', group: 'D' },
    { name: 'Indonesia', flag: '🇮🇩', group: 'D' },
    { name: 'Emiratos Árabes', flag: '🇦🇪', group: 'D' },
    // Group E
    { name: 'España', flag: '🇪🇸', group: 'E' },
    { name: 'Países Bajos', flag: '🇳🇱', group: 'E' },
    { name: 'Albania', flag: '🇦🇱', group: 'E' },
    { name: 'Ecuador', flag: '🇪🇨', group: 'E' },
    // Group F
    { name: 'Alemania', flag: '🇩🇪', group: 'F' },
    { name: 'Uruguay', flag: '🇺🇾', group: 'F' },
    { name: 'Panamá', flag: '🇵🇦', group: 'F' },
    { name: 'Serbia', flag: '🇷🇸', group: 'F' },
    // Group G
    { name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'G' },
    { name: 'Senegal', flag: '🇸🇳', group: 'G' },
    { name: 'Paraguay', flag: '🇵🇾', group: 'G' },
    { name: 'Dinamarca', flag: '🇩🇰', group: 'G' },
    // Group H
    { name: 'Portugal', flag: '🇵🇹', group: 'H' },
    { name: 'Irán', flag: '🇮🇷', group: 'H' },
    { name: 'Camerún', flag: '🇨🇲', group: 'H' },
    { name: 'Corea del Sur', flag: '🇰🇷', group: 'H' },
  ];

  let teamsCreated = 0;
  for (const team of teams) {
    const existing = await prisma.team.findUnique({ where: { name: team.name } });
    if (!existing) {
      await prisma.team.create({ data: team });
      teamsCreated++;
    }
  }
  console.log(`✅ ${teamsCreated} equipos creados (${teams.length - teamsCreated} ya existían)`);

  // ─── SEED SAMPLE MATCHES ────────────────────────────────
  const existingMatches = await prisma.match.count();
  if (existingMatches === 0) {
    const allTeams = await prisma.team.findMany();
    const getTeamId = (name: string) => allTeams.find(t => t.name === name)?.id;

    const sampleMatches = [
      { home: 'México', away: 'Bolivia', date: '2026-06-11T18:00:00Z' },
      { home: 'Estados Unidos', away: 'Canadá', date: '2026-06-11T21:00:00Z' },
      { home: 'Argentina', away: 'Uzbekistán', date: '2026-06-12T15:00:00Z' },
      { home: 'Colombia', away: 'Egipto', date: '2026-06-12T18:00:00Z' },
      { home: 'Brasil', away: 'China', date: '2026-06-13T15:00:00Z' },
      { home: 'Japón', away: 'Turquía', date: '2026-06-13T18:00:00Z' },
      { home: 'Francia', away: 'Emiratos Árabes', date: '2026-06-14T15:00:00Z' },
      { home: 'España', away: 'Ecuador', date: '2026-06-14T21:00:00Z' },
    ];

    let matchesCreated = 0;
    for (const m of sampleMatches) {
      const homeId = getTeamId(m.home);
      const awayId = getTeamId(m.away);
      if (homeId && awayId) {
        await prisma.match.create({
          data: {
            homeTeamId: homeId,
            awayTeamId: awayId,
            matchDate: new Date(m.date),
          },
        });
        matchesCreated++;
      }
    }
    console.log(`✅ ${matchesCreated} partidos de ejemplo creados`);
  } else {
    console.log(`ℹ️  Ya existen ${existingMatches} partidos, no se crearon nuevos.`);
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
