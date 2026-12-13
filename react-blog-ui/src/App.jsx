import { useState } from "react";

import Header from "./components/Header";
import BlogCard from "./components/BlogCard";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";

import posts from "./data/posts.json";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [...new Set(posts.map((post) => post.category))];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Header />

      <main className="container">
        <section className="controls">
          <SearchBar search={search} setSearch={setSearch} />

          <CategoryFilter
            category={category}
            setCategory={setCategory}
            categories={categories}
          />
        </section>

        <section className="blog-grid">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))
          ) : (
            <p className="no-results">No blog posts found.</p>
          )}
        </section>
      </main>
    </>
  );
}

export default App;