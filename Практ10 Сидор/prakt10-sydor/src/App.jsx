
import Header from "./components/header";
import Hero from "./components/hero";
import Books from "./components/books";
import FeaturedBook from "./components/featuredbooks";
import Footer from "./components/footer";
import "./App.css";

function App() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Books />
                <FeaturedBook
                    title="Featured Books for Thoughtful Living"
                    author="By Maya Ellison"
                    description="Explore our carefully selected collection of books about personal growth, creativity, nature, and everyday life. Each book offers a fresh perspective on finding inspiration in simple moments. With beautiful botanical illustrations and meaningful stories, these books are a wonderful addition to any home library."
                    image="/images/book-7.png"
                    reverse={false}
                />
                <FeaturedBook
                    title="Hold Still"
                    author="By Jonah Reeves"
                    description="Hold Still is a collection of thoughtful essays and personal reflections about appreciating the present moment. The book explores the beauty of ordinary experiences and encourages readers to discover new meaning in their daily routines. Its gentle writing style makes it a perfect choice for a quiet afternoon with a favourite cup of tea."
                    image="/images/book-8.png"
                    reverse={true}
                />
            </main>
            <Footer />
        </>
    );
}
export default App;
