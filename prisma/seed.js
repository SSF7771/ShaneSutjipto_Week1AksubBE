const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.book.deleteMany();

  const books = [];
  for (let i = 1; i <= 20; i++) {
    books.push({
      title: `Book Title ${i}`,
      author: i % 2 === 0 ? "JK Rowling" : "Conan Doyle",
      genre: i % 2 === 0 ? 'Fantasy' : 'Mystery',
      publishedYear: 2000 + i,
      stock: 101 + i,
    });
  }

  await prisma.book.createMany({
    data: books,
  });

  console.log("Seeding complete!");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());