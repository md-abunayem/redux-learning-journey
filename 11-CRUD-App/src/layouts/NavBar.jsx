import React from 'react';
import {Link} from "react-router"

import styles from "./NavBar.module.css"

const NavBar = () => {
  return (
    <div className={styles.navContainer}>
    <Link to={"/home"}>Home</Link>
    <Link to={"/show-books"}>Show Books</Link>
    <Link to={"/add-books"}>Add Books</Link>
    </div>
  )
}

export default NavBar