import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useParams, useNavigate } from "react-router-dom";

export default function Siswa() {
  // ================== STATE ==================
  const [loading, setLoading] = useState(false);
  const [layanan, setLayanan] = useState([]);
  const [namaSiswa, setNamaSiswa] = useState("");
  const [alamatSiswa, setAlamatSiswa] = useState("");
  const [tglSiswa, setTglSiswa] = useState("");
  const [jurusanSiswa, setJurusanSiswa] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  // ================== EFFECT ==================
  useEffect(() => {
    fetchLayanan();
    if (id) fetchLayananById();
  }, [id]);

  // ================== FETCH SEMUA LAYANAN ==================
  const fetchLayanan = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/data_siswa");
      setLayanan(res.data);
    } catch (err) {
      console.error("❌ Gagal fetch layanan:", err);
    } finally {
      setLoading(false);
    }
  };

  // ================== FETCH LAYANAN BY ID ==================
  const fetchLayananById = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/data_siswa/${id}`);
      const data = res.data;

      setNamaSiswa(data.namaSiswa || "");
      setAlamatSiswa(data.alamatSiswa || "");
      setTglSiswa(data.tglSiswa || "");
      setJurusanSiswa(data.jurusanSiswa || "");
    } catch (err) {
      console.error("❌ Gagal fetch layanan by ID:", err);
    }
  };

  // ================== HANDLE SUBMIT ==================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      namaSiswa,
      alamatSiswa,
      tglSiswa,
      jurusanSiswa,
    };


    try {
      if (id) {
        // EDIT
        await axios.put(`http://localhost:3000/api/data_siswa/${id}`, payload, {
          headers: { "Content-Type": "application/json" },
        });
        alert("✅ Data siswa berhasil diubah");
      } else {
        // TAMBAH
        await axios.post("http://localhost:3000/api/data_siswa", payload, {
          headers: { "Content-Type": "application/json" },
        });
        alert("✅ Data siswa berhasil ditambah");

        // Reset form
        setNamaSiswa("");
        setAlamatSiswa("");
        setTglSiswa("");
        setJurusanSiswa("");
      }

      fetchLayanan();
      navigate("/DataSiswa");
    } catch (err) {
      console.error("❌ Gagal menyimpan data siswa:", err.response?.data || err.message);
      alert("❌ Gagal menyimpan data. Cek konsol untuk detail error.");
    }
  };

  // ================== RENDER ==================
  return (
    <div className="container mt-5">
      <div className="card shadow mb-4">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">{id ? "Edit Data Siswa" : "Tambah Data Siswa"}</h5>
        </div>

        <div className="card-body">
          {loading && <p>Loading data siswa...</p>}

          <form onSubmit={handleSubmit}>
            {/* Input Nama Siswa */}
            <div className="mb-3">
              <label className="form-label">Nama Siswa</label>
              <input
                type="text"
                className="form-control"
                placeholder="Masukkan nama siswa"
                value={namaSiswa}
                onChange={(e) => setNamaSiswa(e.target.value)}
                required
              />
            </div>

            {/* Input Alamat Siswa */}
            <div className="mb-3">
              <label className="form-label">Alamat Siswa</label>
              <input
                type="text"
                className="form-control"
                placeholder="Masukkan alamat siswa"
                value={alamatSiswa}
                onChange={(e) => setAlamatSiswa(e.target.value)}
                required
              />
            </div>

            {/* Input Tanggal Lahir */}
            <div className="mb-3">
              <label className="form-label">Tanggal Lahir</label>
              <input
                type="date"
                className="form-control"
                value={tglSiswa}
                onChange={(e) => setTglSiswa(e.target.value)}
                required
              />
            </div>

            {/* Input Jurusan */}
            <div className="mb-3">
              <label className="form-label">Jurusan Siswa</label>
              <input
                type="text"
                className="form-control"
                placeholder="Masukkan jurusan siswa"
                value={jurusanSiswa}
                onChange={(e) => setJurusanSiswa(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-success">
              {id ? "Update" : "Tambah"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
