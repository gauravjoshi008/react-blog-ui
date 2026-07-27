import { BookOpen } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <BookOpen size={28} />
          <span>DevBlog</span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#blogs">Blogs</a>
          <a href="#about">About</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;