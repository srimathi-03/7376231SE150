import { useState } from 'react';
import Home from './pages/Home';
import PriorityPage from './pages/PriorityPage';
import Navbar from './components/Navbar';

function App() {

  const [page, setPage] = useState('home');

  return (
    <div>

      <Navbar setPage={setPage} />

      {page === 'home' ? <Home /> : <PriorityPage />}

    </div>
  );
}

export default App;