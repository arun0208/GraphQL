import { useMutation } from "@apollo/client/react";
import { CREATE_BOOK, GET_BOOKS } from "../books.gql";
import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";

export default function AddBook() {
  const navigate = useNavigate();
  const [createBook] = useMutation(CREATE_BOOK, {
    refetchQueries: [GET_BOOKS],
  });

  const handleSubmit = async (values) => {
    await createBook({ variables: values });
    navigate("/");
  };

  return (
    <div>
      <h1>Add Book</h1>
      <BookForm onSubmit={handleSubmit} />
    </div>
  );
}
