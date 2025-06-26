import React from 'react'
import {useLocation} from "react-router";
import {useState} from "react";
import styles from './EditBook.module.css';
import { useDispatch } from 'react-redux';
import {editBook} from "./BooksSlice";

const EditBook = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const [id, setId] = useState(location.state.id);
    const [title, setTitle] = useState(location.state.title);
    const [author, setAuthor] = useState(location.state.author);
    console.log(id, title, author);

    const handleSubmit= (e)=>{
        e.preventDefault();
        dispatch(editBook({id, title, author}));
    }
  return (
    <>
    <h1 style={{textAlign:"center", paddingTop:"30px",paddingBottom:"30px",}}>Edit Books</h1>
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
    </>
  )
}

export default EditBook