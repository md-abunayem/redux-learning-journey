import React, { useState } from 'react';
import styles from './AddBooks.module.css'; // ✅ Import external CSS module
import { useDispatch } from 'react-redux';
import {useNavigate} from "react-router"
import { v4 as uuidv4 } from 'uuid';
import {addBook} from "./BooksSlice";


const AddBooks = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const dispatch= useDispatch();
  // const useSelector = useSelector((state)=>state.booksReducer.);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBook = {id: uuidv4(), title, author}
    console.log(newBook)
    dispatch(addBook(newBook));
    navigate("/show-books");
  };

  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>Add Book</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Title: </label>
          <input
            type="text"
            name="title"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="author">Author: </label>
          <input
            type="text"
            name="author"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>
        <button type="submit" className={styles.btn}>Submit</button>
      </form>
    </div>
  );
};

export default AddBooks;
