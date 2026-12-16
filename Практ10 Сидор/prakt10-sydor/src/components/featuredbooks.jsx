function FeaturedBooks({title, author, description, image, reverse}) {
    return (
        <section className={reverse ? "featured reverse" : "featured"}>
            <div className="featured-text">
                <h2>{title}</h2>
                <h4>{author}</h4>
                <p>{description}</p>
            </div>
            <img src={image} alt={title} />
        </section>
    );
}
export default FeaturedBooks;