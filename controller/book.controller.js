const Book = require("../schema/book.schema");

const getAllBooks = async (req, res) => {
  try {
    const {
      period,
      genre,
      search,
      page = 1,
      limit = 10,
      sort = "createdAt",
      order = "desc",
    } = req.query;

    const filter = {};

    if (period) filter.period = period;
    if (genre) filter.genre = genre;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const sortObj = { [sort]: order === "asc" ? 1 : -1 };

    const [books, total] = await Promise.all([
      Book.find(filter).sort(sortObj).skip(skip).limit(Number(limit)),
      Book.countDocuments(filter),
    ]);

    res.status(200).json({
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      books,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOneBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({ message: "Kitob topilmadi" });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addBook = async (req, res) => {
  try {
    const {
      title,
      author,
      description,
      period,
      genre,
      price,
      published_year,
      pages,
    } = req.body;

    const book = await Book.create({
      title,
      author,
      description,
      period,
      genre,
      price,
      published_year,
      pages,
    });

    res.status(201).json({ message: "Kitob qo'shildi", book });
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: "Validatsiya xatosi", errors });
    }
    res.status(500).json({ message: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ message: "Kitob topilmadi" });
    }

    const updated = await Book.findByIdAndUpdate(
      id,
      { ...req.body },
      { new: true, runValidators: true },
    );

    res.status(200).json({ message: "Kitob yangilandi", book: updated });
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: "Validatsiya xatosi", errors });
    }
    res.status(500).json({ message: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ message: "Kitob topilmadi" });
    }

    await Book.findByIdAndDelete(id);

    res.status(200).json({ message: "Kitob o'chirildi" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllBooks, getOneBook, addBook, updateBook, deleteBook };
