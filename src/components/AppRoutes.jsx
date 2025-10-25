import DataSiswa from "../contents/DataSiswa";
import Siswa from "../contents/Siswa";
import HalamanAwal from "../contents/home";
import { Routes, Route } from 'react-router-dom';

function AppRoutes() {
    return(
        <div className="container">

            <Routes>
                <Route path="/DataSiswa" element={<DataSiswa/>}/>
                <Route path="/Siswa" element={<Siswa/>}/>
                <Route path="/Siswa/:id" element={<Siswa/>}/>
                <Route path="/" element={<HalamanAwal/>}/>
            </Routes>
        </div>
    )
}

export default AppRoutes;