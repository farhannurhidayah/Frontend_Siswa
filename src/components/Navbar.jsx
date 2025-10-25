import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#000000ff" }}>
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img src="icon.png" alt="Bootstrap" width="60" height="auto" />
        </a>

        {/* Tombol toggle (untuk tampilan mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu navigasi */}
        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Tambahkan margin start besar agar menu jauh dari logo */}
          <ul className="navbar-nav" style={{ marginLeft: "450px", fontSize: "20px" }}>
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/DataSiswa">
                Data Siswa
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/Siswa">
                Siswa
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
