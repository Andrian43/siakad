import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import MainLayout from "./assets/layout/Mainlayout";
import Dashboard from "./assets/pages/Dashboard";
import MahasiswaLayout from "./assets/pages/Mahasiswa";
import MahasiswaList from "./assets/pages/Mahasiswa/MahasiswaList";
import MahasiswaForm from "./assets/pages/Mahasiswa/MahasiswaForm";
import MatakuliahLayout from "./assets/pages/Matakuliah";
import MatakuliahList from "./assets/pages/Matakuliah/MatakuliahList";
import MatakuliahForm from "./assets/pages/Matakuliah/MatakuliahForm";

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mahasiswa" element={<MahasiswaLayout />}>
            <Route index element={<MahasiswaList />} />
            <Route path="new" element={<MahasiswaForm />} />
          </Route>
          <Route path="/matakuliah" element={<MatakuliahLayout />}>
            <Route index element={<MatakuliahList />} />
            <Route path="new" element={<MatakuliahForm />} />
          </Route>
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
