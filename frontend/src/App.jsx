import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import PublishCharger from './pages/publishCharger.jsx';
import Login from './pages/Login.jsx';
import Landing from './pages/LandingPage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Landing />}
        />
        
        <Route
          path="/login"
          element={<Login />}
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