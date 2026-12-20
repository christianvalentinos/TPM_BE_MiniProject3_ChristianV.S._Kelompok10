const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

const positions = [
  { kode: "GK", nama: "Goalkeeper" },
  { kode: "DF", nama: "Defender" },
  { kode: "MF", nama: "Midfielder" },
  { kode: "WR", nama: "Winger" },
  { kode: "ST", nama: "Striker" },
];

// harga dalam satuan juta
const players = [
  { nama: "Mike Maignan", usia: 31, kode: "GK", kaki: "Kanan", rating: 85, harga: 45 },
  { nama: "Gregor Kobel", usia: 28, kode: "GK", kaki: "Kanan", rating: 86, harga: 50 },
  { nama: "Diogo Costa", usia: 26, kode: "GK", kaki: "Kanan", rating: 87, harga: 55 },

  { nama: "Jurrien Timber", usia: 25, kode: "DF", kaki: "Kanan", rating: 86, harga: 70 },
  { nama: "Pau Cubarsi", usia: 19, kode: "DF", kaki: "Kanan", rating: 88, harga: 80 },
  { nama: "Gabriel Magalhaes", usia: 29, kode: "DF", kaki: "Kiri", rating: 87, harga: 70 },
  { nama: "Josko Gvardiol", usia: 25, kode: "DF", kaki: "Kiri", rating: 86, harga: 75 },
  { nama: "Alessandro Bastoni", usia: 27, kode: "DF", kaki: "Kiri", rating: 87, harga: 70 },
  { nama: "Levi Colwill", usia: 23, kode: "DF", kaki: "Kiri", rating: 84, harga: 55 },

  { nama: "Florian Wirtz", usia: 23, kode: "MF", kaki: "Kanan", rating: 90, harga: 100 },
  { nama: "Nico Paz", usia: 22, kode: "MF", kaki: "Kiri", rating: 86, harga: 70 },
  { nama: "Pedri", usia: 24, kode: "MF", kaki: "Kanan", rating: 89, harga: 120 },
  { nama: "Jamal Musiala", usia: 23, kode: "MF", kaki: "Kanan", rating: 90, harga: 110 },
  { nama: "Warren Zaire-Emery", usia: 20, kode: "MF", kaki: "Kanan", rating: 87, harga: 80 },
  { nama: "Joao Neves", usia: 22, kode: "MF", kaki: "Kanan", rating: 87, harga: 85 },

  { nama: "Lamine Yamal", usia: 19, kode: "WR", kaki: "Kiri", rating: 94, harga: 180 },
  { nama: "Rafael Leao", usia: 27, kode: "WR", kaki: "Kiri", rating: 87, harga: 90 },
  { nama: "Savinho", usia: 22, kode: "WR", kaki: "Kiri", rating: 85, harga: 60 },
  { nama: "Bukayo Saka", usia: 25, kode: "WR", kaki: "Kiri", rating: 88, harga: 110 },
  { nama: "Desire Doue", usia: 21, kode: "WR", kaki: "Kanan", rating: 87, harga: 75 },

  { nama: "Erling Haaland", usia: 26, kode: "ST", kaki: "Kiri", rating: 93, harga: 200 },
  { nama: "Viktor Gyokeres", usia: 28, kode: "ST", kaki: "Kanan", rating: 88, harga: 75 },
  { nama: "Alexander Isak", usia: 27, kode: "ST", kaki: "Kanan", rating: 89, harga: 100 },
  { nama: "Benjamin Sesko", usia: 23, kode: "ST", kaki: "Kanan", rating: 86, harga: 75 },
  { nama: "Hugo Ekitike", usia: 24, kode: "ST", kaki: "Kanan", rating: 85, harga: 65 },
];

async function main() {
  await prisma.player.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  const users = [];
  for (const [nama, email] of [
    ["Pengguna Satu", "user1@example.com"],
    ["Pengguna Dua", "user2@example.com"],
  ]) {
    users.push(await prisma.user.create({ data: { nama, email, password: passwordHash } }));
  }

  const positionIdByKode = {};
  for (const pos of positions) {
    const saved = await prisma.position.upsert({
      where: { kode: pos.kode },
      update: { nama: pos.nama },
      create: pos,
    });
    positionIdByKode[pos.kode] = saved.id;
  }

  await prisma.player.createMany({
    data: players.map(({ kode, ...rest }, index) => ({
      ...rest,
      positionId: positionIdByKode[kode],
      userId: users[index % users.length].id,
    })),
  });

  console.log(
    `Seeding selesai: ${users.length} pengguna, ${positions.length} posisi, ${players.length} pemain.`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });