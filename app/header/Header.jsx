export default function Header() {
  return (
    <header style={styles.header}>
      <h2 style={styles.logo}>Solid Corn</h2>

      <nav>
        <a style={styles.link} href="/">Home</a>
        <a style={styles.link} href="/about">About</a>
        <a style={styles.link} href="/services">Services</a>
        <a style={styles.link} href="/contact">Contact</a>
        <a style={styles.link} href="/help">Help</a>
      </nav>
    </header>
    
    
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#222",
    color: "#fff"
  },
  logo: {
    margin: 0
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    marginLeft: "15px"
  }
};
