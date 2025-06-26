import React from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./ShowBooks.module.css"; // ✅ Import CSS module
import { deleteBook } from "./BooksSlice";
import { Link } from "react-router";

const ShowBooks = () => {
  const books = useSelector((state) => state.booksReducer.books);
  const dispatch = useDispatch();

  const handleDelete = (id) => {
    dispatch(deleteBook(id));
  };

  return (
    <div className={styles.page}>
      <h2 className={styles.heading}>List of Books</h2>
      <table className={styles.bookTable}>
        <thead>
          <tr>
            <th className={styles.cellTitle}>Title</th>
            <th className={styles.cellAuthor}>Author</th>
            <th className={styles.cellAction}>Action</th>
          </tr>
        </thead>
        <tbody>
          {books &&
            books.map((book, index) => {
              const { id, title, author } = book;
              return (
                <tr key={index}>
                  <td className={styles.cellTitle}>{title}</td>
                  <td className={styles.cellAuthor}>{author}</td>
                  <td className={styles.cellAction}>
                    <Link to="/edit-book" state={{id, title,author}}>
                      <button className={styles.btn}>Edit</button>
                    </Link>
                    <button
                      className={styles.btn}
                      onClick={() => handleDelete(id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
};

export default ShowBooks;
