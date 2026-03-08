const prisma = require("../utils/prismaClient");

// CREATE
const createBook = async (req, res) => {
  try {
    const { title, author, genre, publishedYear, stock } = req.body;

    if(!title | !author || !genre || !publishedYear | !stock)
      return res.status(400).json({
        success: false,
        message: "Please input the required fields!"
      });

    const book = await prisma.book.create({
      data: {
        title,
        author,
        genre,
        publishedYear: parseInt(publishedYear),
        stock: parseInt(stock),
      },
    });

    res.status(201).json({ message: "Book created", data: book });
  } catch (error) {
    res.status(500).json({ message: "Failed to create book: ", error });
  }
};

// READ
const getAllBooks = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const books = await prisma.book.findMany({
      skip: parseInt(skip),
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' }
    });

    const totalData = await prisma.book.count();

    res.status(200).json({
      data: books,
      meta: {
        totalData,
        page: parseInt(page),
        totalPages: Math.ceil(totalData / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch all books: ", error });
  }
};

// UPDATE
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, genre, publishedYear, stock } = req.body;

    // Check if exists
    const existingBook = await prisma.book.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingBook) 
      return res.status(404).json({ message: "Book not found" });

    const updatedBook = await prisma.book.update({
      where: { id: parseInt(id) },
      data: {
        title,
        author,
        genre,
        publishedYear: publishedYear ? parseInt(publishedYear) : undefined,
        stock: stock ? parseInt(stock) : undefined,
      },
    });

    res.status(200).json({ message: "Book updated", data: updatedBook });
  } catch (error) {
    res.status(500).json({ message: "Failed to update book details: ", error });
  }
};

// DELETE
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await prisma.book.findUnique({
      where: { id: parseInt(id) },
    });

    if (!book) 
      return res.status(404).json({ message: "Book not found" });

    await prisma.book.delete({ where: { id: parseInt(id) } });

    res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete book: ", error });
  }
};

module.exports = {
  createBook,
  getAllBooks,
  updateBook,
  deleteBook,
};
