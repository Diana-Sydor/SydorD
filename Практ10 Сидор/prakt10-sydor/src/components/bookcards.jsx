function Bookcards ({name, image, author, price, oldprice}) {
    return (
        <div className="book-card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
            <div className="price">
                <del>${oldprice.toFixed(2)}</del>
                <span>${price.toFixed(2)}</span>
            </div>
            <button>Add to Cart</button>
        </div>
    )
}

export default Bookcards