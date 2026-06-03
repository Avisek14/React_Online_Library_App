import { createSlice } from "@reduxjs/toolkit";
import books from "../data/books";

// Redux slice for managing the books list
const booksSlice = createSlice({
  name: "books",
  initialState: {
    booksList: books, // start with dummy data
  },
  reducers: {
    // Action to add a new book to the beginning of the list
    addBook: (state, action) => {
      state.booksList.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;