import { Calendar, Clock, User } from "lucide-react";

function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <img
        src={post.image}
        alt={post.title}
        className="blog-image"
      />

      <div className="blog-content">
        <span className="category">{post.category}</span>

        <h2>{post.title}</h2>

        <p className="excerpt">
          {post.excerpt}
        </p>

        <div className="blog-meta">
          <span>
            <User size={16} />
            {post.author}
          </span>

          <span>
            <Calendar size={16} />
            {post.date}
          </span>

          <span>
            <Clock size={16} />
            {post.readTime}
          </span>
        </div>

        <button className="read-more">
          Read More →
        </button>
      </div>
    </article>
  );
}

export default BlogCard;