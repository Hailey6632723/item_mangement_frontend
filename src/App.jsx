import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ItemsPage from './pages/ItemsPage';
import ItemEditPage from './pages/ItemEditPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Item Management
          </h1>

          <Routes>
            <Route path="/" element={<ItemsPage />} />
            <Route path="/items/:id" element={<ItemEditPage />} />
            <Route path="*" element={<div>404 - Page not found</div>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;