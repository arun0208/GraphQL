import React from "react";
import { createBrowserRouter } from "react-router-dom";
import BookList from "./pages/BookList";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <BookList />,
  },
  {
    path: "/add",
    element: <AddBook />,
  },
  {
    path: "/edit/:id",
    element: <EditBook />,
  },
]);
