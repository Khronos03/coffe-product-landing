import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import ConsentBanner from "./components/ConsentBanner";
import { CartProvider } from "./cart";
import ErrorBoundary from "./components/ErrorBoundary";

const CoffeeRecipes = lazy(() => import("./pages/CoffeeRecipes"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Privacy = lazy(() => import("./pages/Privacy"));
const OrderStatus = lazy(() => import("./pages/OrderStatus"));
const OrderTracking = lazy(() => import("./pages/OrderTracking"));
const Review = lazy(() => import("./pages/Review"));
const EmprendePage = lazy(() => import("./pages/EmprendePage"));

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
      <ErrorBoundary>
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Un enlace por lote para compartir y para buscadores: /cafe/honey, /cafe/geisha… */}
          <Route path="/cafe/:lote" element={<Home />} />
          <Route path="/recetas-cafe" element={<CoffeeRecipes />} />
          <Route path="/privacidad" element={<Privacy />} />
          <Route path="/pedido/estado" element={<OrderStatus />} />
          <Route path="/seguimiento/:token" element={<OrderTracking />} />
          <Route path="/resena/:token" element={<Review />} />
          <Route path="/emprende" element={<EmprendePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      </ErrorBoundary>
      <ConsentBanner />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
