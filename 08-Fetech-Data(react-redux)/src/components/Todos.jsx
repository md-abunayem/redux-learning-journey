import React from "react";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllTodos } from "../services/actions/todosActions";

const Todos = () => {
  const todos = useSelector((state) => state.todos);
  const error = useSelector((state) => state.error);
  const isLoading = useSelector((state) => state.isLoading);

  //   const { todos, isLoading, error } = useSelector((state) => state);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllTodos());
  }, []);

  return (
    <div>
      <h1>Todo App</h1>
      {isLoading && <p>Loading todos....</p>}
      {error && <h3>{error.message}</h3>}
      <section style={{display:"flex", flexWrap:"wrap",justifyContent:"space-around"}}>
        {todos &&
          todos.map((todo) => {
            return (
              <article
                key={todo.id}
                style={{
                  border: "1px solid #e0e0e0",
                  borderRadius: "12px",
                  padding: "20px",
                  margin: "16px",
                  backgroundColor: "#fff",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.08)",
                  width: "300px",
                  transition: "transform 0.2s ease-in-out",
                }}
              >
                <h4>{todo.id}</h4>
                <p>{todo.title}</p>
              </article>
            );
          })}
      </section>
    </div>
  );
};

export default Todos;
