function Footer() {
    return (
        <footer className="footer">
            <div className="footer-logo">
                <img src="/images/logo.png" alt="Logo" />
                <span>Book Store</span>
            </div>
            <div className="footer-content">

                <div className="footer-column">
                    <h4>Address</h4>
                    <p>Leaf & Letter Books</p>
                    <p>148 Willow Street</p>
                    <p>Portland, OR 97205</p>
                </div>
                <div className="footer-column">
                    <h4>Opening Hours</h4>
                    <p>Monday-Friday: 9:00 AM-7:00 PM</p>
                    <p>Saturday: 10:00 AM-6:00 PM</p>
                    <p>Sunday: 11:00 AM-5:00 PM</p>
                </div>
                <div className="footer-column">
                    <h4>Contact</h4>
                    <p>Phone: +1 503 555 0148</p>
                    <p>Email: hello@leafandletterbooks.com</p>
                </div>
                <div className="footer-column">
                    <h4>Send Us a Message</h4>
                    <p>
                        Looking for a particular title,
                        planning a book club order,
                        or interested in an upcoming event?
                    </p>
                </div>
            </div>
        </footer>
    )
}
export default Footer