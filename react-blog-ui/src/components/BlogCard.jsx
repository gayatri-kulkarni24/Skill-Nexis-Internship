function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <img src={post.image} alt={post.title} />

      <div className="blog-content">
        <span className="category">{post.category}</span>

        <h2>{post.title}</h2>

        <p>{post.description}</p>

        <div className="blog-meta">
          <span>By {post.author}</span>
          <span>{post.date}</span>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;