import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import PublishCharger from './pages/publishCharger.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/publish-charger" replace />}
        />

        <Route
          path="/publish-charger"
          element={<PublishCharger />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;