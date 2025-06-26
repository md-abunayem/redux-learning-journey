import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "./postsSlice";

const Posts = () => {
  const { posts, isLoading, error } = useSelector((state) => state.posts);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPosts());
  }, []);

  return (
    <div style={{display: "flex", 
                flexWrap : "wrap",
                justifyContent: "space-around"}}>
      {isLoading && <h2>Loding......</h2>}
      {error && <h3>{error}</h3>}
      {posts &&
        posts.map((post) => {
          return (
            <article
              key={post.id}
              style={{
                width: "300px",
                borderRadius: "12px",
                overflow: "hidden",
                backgroundColor: "#fff",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.3s ease",
                margin: "1rem",
                
              }}
            >
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </article>
          );
        })}
    </div>
  );
};

export default Posts;
