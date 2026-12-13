
function Footer({ name }) {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {name}. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
