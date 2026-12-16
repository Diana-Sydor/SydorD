function Header() {
    return (
        <header className="header">
            <img src="/images/logo.png" className="logo" />
            <nav>
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Contact</a>
                <a href="#">Page 1</a>
                <a href="#">Page 2</a>
                <a href="#">Store</a>
            </nav>
            <div className="cart">🛒</div>
        </header>
    );
}
export default Header;