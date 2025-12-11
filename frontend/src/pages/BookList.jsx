import { useQuery, useMutation } from "@apollo/client/react";
import { GET_BOOKS, DELETE_BOOK } from "../books.gql";
import { Link } from "react-router-dom";

export default function BookList() {
  console.log("booklist loaded")
  const { loading, error, data } = useQuery(GET_BOOKS);
  const [deleteBook] = useMutation(DELETE_BOOK, {
    refetchQueries: [GET_BOOKS],
  });

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error.message}</h2>;

  return (
    <div>
      <h1>Books</h1>
      <Link to="/add">➕ Add New Book</Link>

      <ul>
        {data.books.map((b) => (
          <li key={b.id} style={{ margin: "10px 0" }}>
            <strong>{b.title}</strong> — {b.author}

            <Link to={`/edit/${b.id}`} style={{ marginLeft: 10 }}>
              ✏️ Edit
            </Link>

            <button
              onClick={() => deleteBook({ variables: { id: b.id } })}
              style={{ marginLeft: 10 }}>
              ❌ Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
