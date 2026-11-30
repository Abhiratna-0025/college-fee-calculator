// Simple bottom footer. Hidden when printing the receipt.

function Footer() {
  return (
    <footer className="app-footer no-print">
      <div className="container">
        <p>
          © {new Date().getFullYear()} National Institute of Technology &amp;
          Sciences — Accounts Office Portal
        </p>
      </div>
    </footer>
  );
}

export default Footer;
