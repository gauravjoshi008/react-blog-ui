import BlogCard from "./BlogCard";

function BlogList({ posts }) {
  if (posts.length === 0) {
    return (
      <div className="no-results">
        <h2>No blog posts found</h2>
        <p>Try changing your search or filter.</p>
      </div>
    );
  }

  return (
    <div className="blog-grid">
      {posts.map((post) => (
        <BlogCard
          key={post.id}
          post={post}
        />
      ))}
    </div>
  );
}

export default BlogList;