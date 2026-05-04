import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from './constants/routes';
import { FixturesPage } from './pages/FixturesPage';
import { MatchDetailsPage } from './pages/MatchDetailsPage';

function App() {
  return (
    <Routes>
      <Route path={ROUTES.fixtures} element={<FixturesPage />} />
      <Route path={ROUTES.matchDetailsPattern} element={<MatchDetailsPage />} />
      <Route path="*" element={<Navigate to={ROUTES.fixtures} replace />} />
    </Routes>
  );
}

export default App;
