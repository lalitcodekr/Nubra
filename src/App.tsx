import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HoldingsPage } from "@/pages/HoldingsPage";
import { StockPage } from "@/pages/StockPage";
import { SlbmLandingPage } from "@/pages/SlbmLandingPage";
import { OrderTicketPage } from "@/pages/OrderTicketPage";
import { ReviewPage } from "@/pages/ReviewPage";
import { OrderStatusPage } from "@/pages/OrderStatusPage";
import { MyLendingPage } from "@/pages/MyLendingPage";
import { DemoControls } from "@/components/DemoControls";
import { ToastContainer } from "@/components/ToastContainer";
import { useSlbmStore } from "@/state/store";

function AnimatedRoutes() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.15, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Navigate to="/holdings" replace />} />
          <Route path="/holdings" element={<HoldingsPage />} />
          <Route path="/stock/:symbol" element={<StockPage />} />
          <Route path="/slbm" element={<SlbmLandingPage />} />
          <Route path="/slbm/lend/:symbol" element={<OrderTicketPage />} />
          <Route path="/slbm/review" element={<ReviewPage />} />
          <Route path="/slbm/order/:id" element={<OrderStatusPage />} />
          <Route path="/slbm/my-lending" element={<MyLendingPage />} />
          <Route path="*" element={<Navigate to="/holdings" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function AppShell() {
  const demoOpen = useSlbmStore((s) => s.demoOpen);

  return (
    <div className={demoOpen ? "lg:pr-[320px]" : ""}>
      <AnimatedRoutes />
      <ToastContainer />
      <DemoControls />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
