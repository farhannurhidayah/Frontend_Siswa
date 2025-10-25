import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="jumbotron mt-5 text-center">
      <h1 className="display-4 fw-bold text-center">
        Selamat Datang di Website Data Siswa
      </h1>
      <p className="lead mt-3">
        Platform ini dirancang untuk mempermudah pengelolaan dan pemantauan data siswa secara
        cepat, akurat, dan terorganisir. Dengan tampilan yang sederhana dan interaktif,
        Anda dapat mengakses informasi siswa hanya dalam beberapa klik.
      </p>
     
      <Link className="btn btn-primary btn-lg mt-3" to="/Siswa" role="button">
        Lihat Data Siswa
      </Link>
    </div>
  );
}

export default Home;
