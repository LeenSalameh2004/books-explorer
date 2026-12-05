import booksImage from "../assets/books.png";
import "./css/Home.css";
 
const Home = () => {
    return (
        <div className="home-card">
            <img src={booksImage} alt="Books" className="home-image" />
            <h2>Welcome to Book Explorer!</h2>
            <p>Browse books and view their details using Open Library API.</p>
        </div>
    );
}
 
export default Home;
