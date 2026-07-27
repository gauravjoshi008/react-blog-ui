import { useEffect, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import BlogList from "./components/BlogList";

import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetch("/posts.json")
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => {
        console.error("Error loading posts:", error);
      });
  }, []);

  const categories = [
    ...new Set(posts.map((post) => post.category))
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      post.excerpt
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Header />

      <main id="home">
        <section className="hero">
          <div className="container">
            <p className="hero-label">WELCOME TO DEVBLOG</p>

            <h1>
              Learn. Build. <span>Grow.</span>
            </h1>

            <p className="hero-description">
              Explore tutorials, development tips, and
              insights about modern web technologies.
            </p>

            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          </div>
        </section>

        <section className="container blogs-section" id="blogs">
          <div className="section-header">
            <div>
              <h2>Latest Articles</h2>
              <p>
                Discover our latest development articles
              </p>
            </div>

            <FilterBar
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </div>

          <BlogList posts={filteredPosts} />
        </section>

        <section className="about-section" id="about">
          <div className="container">
            <h2>About DevBlog</h2>

            <p>
              DevBlog is a simple React-based blog interface
              created to demonstrate reusable components,
              responsive design, JSON data handling, search,
              and filtering functionality.
            </p>
          </div>
        </section>
      </main>

      <footer>
        <p>
          © 2026 DevBlog. Built with React.js.
        </p>
      </footer>
    </div>
  );
}

export default App;
9. src/App.css