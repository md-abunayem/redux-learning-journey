import { createSlice } from "@reduxjs/toolkit";

const initialBooks = {
  books: [
    { id: 1, title: "Pother Pachali", author: "Ravindranath Tagore" },
    { id: 2, title: "Kobor", author: "Jasim Uddin" },
  ],
};

const booksSlice = createSlice({
  name: "books",
  initialState: initialBooks,
  reducers: {
    showBooks: (state) => {
      return state;
    },
    addBook: (state, action) => {
      state.books.push(action.payload);
    },

    //another way
    /*
    addBook: (state, action) => {
      return {
      ...state,
      books: [...state.books, action.payload]
      };
    }*/
    deleteBook: (state, action) => {
      return {
        ...state,
        books: state.books.filter((book) => book.id !== action.payload),
      };
    },
    editBook: (state, action) => {
      const { id, title, author } = action.payload;
      const isBookExist = state.books.filter((book) => book.id === id);
      if (isBookExist) {
        isBookExist[0].title = title;
        isBookExist[0].author = author;
      }
    },
  },
});

export const { showBooks, addBook, deleteBook, editBook } = booksSlice.actions;

export default booksSlice.reducer;
