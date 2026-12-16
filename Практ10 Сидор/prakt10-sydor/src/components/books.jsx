import BookCard from "./bookcards";

const books = [
    {
        id: 1,
        name: "Quiet Bloom",
        image: "/images/book-1.png",
        price: 24,
        oldprice: 30
    },
    {
        id: 2,
        name: "Sea of Light",
        image: "/images/book-2.png",
        price: 17,
        oldprice: 20
    },
    {
        id: 3,
        name: "Golden Silence",
        image: "/images/book-3.png",
        price: 12,
        oldprice: 21
    },
    {
        id: 4,
        name: "House of Ferns",
        image: "/images/book-4.png",
        price: 19,
        oldprice: 25
    },
    {
        id: 5,
        name: "Soft Horizon",
        image: "/images/book-5.png",
        price: 20,
        oldprice: 25
    },
    {
        id: 6,
        name: "Morning Glass",
        image: "/images/book-6.png",
        price: 7,
        oldprice: 10
    }
];

function Books() {
    return (
        <section className="books">
            <p>Book Collection</p>
            <h2>My Books</h2>
            <div className="books-grid">
                {books.map(book => (
                    <BookCard
                        key={book.id}
                        name={book.name}
                        image={book.image}
                        price={book.price}
                        oldprice={book.oldprice}
                    />
                ))}
            </div>
        </section>
    );
}
export default Books;