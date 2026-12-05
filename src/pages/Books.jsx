import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./css/Books.css";
 
const Books = () => {
 
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
 
    // Mounting >> send the request only once
    useEffect(() => {
        axios.get("https://openlibrary.org/search.json?q=programming")
            .then((response) => {
                console.log(response.data);
                setBooks(response.data.docs);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setError("Failed to load books");
                setLoading(false);
            })
    }, [])
 
 
    if (loading) {
        return <p className="message">Loading...</p>;
    }
 
    if (error) {
        return <p className="message">{error}</p>;
    }
 
    return (
        <div className="books-grid">
            {books.map((book) => {
                const id = book.key.split('/').pop();
                return (
                    <Link to={`/books/${id}`} key={book.key} className="book-card">
 
                        <div className="book-cover">
                            {book.cover_i ? (
                                <img
                                    src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                                    alt={book.title}
                                />
                            ) : (
                                <p className="no-cover">No cover</p>
                            )}
                        </div>
 
                        <div className="book-info">
                            <h3>{book.title}</h3>
                            <p>{book.author_name ? book.author_name[0] : "Unknown author"}</p>
                        </div>
 
                    </Link>
                );
            })}
        </div>
    );
}
 
export default Books;
