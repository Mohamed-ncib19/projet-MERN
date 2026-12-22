import { useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import RoutePrivee from './components/RoutePrivee';
import Login from './pages/Login';
import Register from './pages/Register';
import Evenements from './pages/Evenements';
import EvenementDetail from './pages/EvenementDetail';
import EvenementForm from './pages/EvenementForm';
import Profil from './pages/Profil';
import Membres from './pages/Membres';
import PageIntrouvable from './pages/PageIntrouvable';

const App = () => {
  const membre = useSelector((state) => state.auth.membre);

  return (
    <>
      {membre && <Navbar />}
      <main>
        <Routes>
          {/* Une fois connecté, "membre" change dans le store et on quitte ces deux pages */}
          <Route path="/login" element={membre ? <Navigate to="/" replace /> : <Login />} />
          <Route path="/register" element={membre ? <Navigate to="/" replace /> : <Register />} />

          <Route element={<RoutePrivee />}>
            <Route path="/" element={<Evenements />} />
            <Route path="/evenements/:id" element={<EvenementDetail />} />
            <Route path="/profil" element={<Profil />} />
          </Route>

          <Route element={<RoutePrivee adminRequis />}>
            <Route path="/evenements/nouveau" element={<EvenementForm />} />
            <Route path="/evenements/:id/modifier" element={<EvenementForm />} />
            <Route path="/membres" element={<Membres />} />
          </Route>

          <Route path="*" element={<PageIntrouvable />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
