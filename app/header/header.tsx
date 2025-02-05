export default function Header() {
  return (
    <header className="sticky h-16 align-middle text-light">
      <nav className="justify-between align-middle">
        <ul className="flex m-auto gap-16 justify-center items-center h-16 bg-primary">
          <li className="h-1 my-auto">
            <a href="/">Home</a>
          </li>
          <li className="h-1 my-auto">
            <a href="/blog">Blog</a>
          </li>
          <li className="h-1 my-auto">
            <a href="/About">About</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
