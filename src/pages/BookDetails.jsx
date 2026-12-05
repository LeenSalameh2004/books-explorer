import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import "./css/BookDetails.css";
 
const BookDetails = () => {
 
    let { id } = useParams();
 
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
 
    // Updating >> runs again every time the id changes
    useEffect(() => {
        axios.get(`https://openlibrary.org/works/${id}.json`)
            .then((response) => {
                console.log(response.data);
                setBook(response.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setError("Failed to load book details");
                setLoading(false);
            })
    }, [id])
 
 
    if (loading) {
        return <p className="message">Loading...</p>;
    }
 
    if (error) {
        return <p className="message">{error}</p>;
    }
 
    // description can be a string OR an object { type, value }
    let description = "No description available.";
    if (typeof book.description === "string") {
        description = book.description;
    } else if (book.description && book.description.value) {
        description = book.description.value;
    }
 
    return (
        <div className="details">
            <h1>{book.title}</h1>
 
            <p className="description">
                <strong>Description: </strong>{description}
            </p>
 
            {book.covers && book.covers.length > 0 ? (
                <img
                    src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
                    alt={book.title}
                    className="details-cover"
                />
            ) : (
                <p className="no-cover-details">No cover</p>
            )}
 
            <div>
                <Link to="/books" className="back-link">Back to Books</Link>
            </div>
        </div>
    );
}
 
export default BookDetails;
