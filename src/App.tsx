import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Settlement from './pages/Settlement';
import Notifications from './pages/Notifications';
import More from './pages/More';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/settlement" element={<Settlement />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/more" element={<More />} />
        </Routes>
      </Layout>
    </Router>
  );
}
