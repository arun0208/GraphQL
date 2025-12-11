import { useQuery, useMutation } from "@apollo/client/react";
import { GET_BOOKS, UPDATE_BOOK } from "../books.gql";
import { useParams, useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, loading } = useQuery(GET_BOOKS);
  const [updateBook] = useMutation(UPDATE_BOOK, {
    refetchQueries: [GET_BOOKS],
  });

  if (loading) return <h2>Loading...</h2>;

  const book = data.books.find((b) => b.id == id);

  const handleSubmit = async (values) => {
    await updateBook({ variables: { id, ...values } });
    navigate("/");
  };

  return (
    <div>
      <h1>Edit Book</h1>
      <BookForm initial={book} onSubmit={handleSubmit} />
    </div>
  );
}
