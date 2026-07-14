import { Route, Routes } from 'react-router-dom';
import { CustomerLayout } from './components/CustomerLayout';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { CheckoutFlow } from './pages/checkout/CheckoutFlow';
import { FulfillmentStep } from './pages/checkout/FulfillmentStep';
import { IdentifyStep } from './pages/checkout/IdentifyStep';
import { AddressStep } from './pages/checkout/AddressStep';
import { PaymentStep } from './pages/checkout/PaymentStep';
import { ReviewStep } from './pages/checkout/ReviewStep';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminOrdersList } from './pages/admin/AdminOrdersList';
import { AdminOrderDetail } from './pages/admin/AdminOrderDetail';
import { AdminMenu } from './pages/admin/AdminMenu';
import { AdminSettings } from './pages/admin/AdminSettings';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/produto/:productId" element={<ProductPage />} />
        <Route path="/carrinho" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutFlow />}>
          <Route index element={<FulfillmentStep />} />
          <Route path="identificacao" element={<IdentifyStep />} />
          <Route path="endereco" element={<AddressStep />} />
          <Route path="pagamento" element={<PaymentStep />} />
          <Route path="revisao" element={<ReviewStep />} />
        </Route>
        <Route path="/pedido/:orderId" element={<OrderTrackingPage />} />
        <Route path="/meus-pedidos" element={<MyOrdersPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="pedidos" element={<AdminOrdersList />} />
        <Route path="pedidos/:orderId" element={<AdminOrderDetail />} />
        <Route path="cardapio" element={<AdminMenu />} />
        <Route path="configuracoes" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
