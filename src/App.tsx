import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";

const FamilyCare = lazy(() => import("./pages/FamilyCare"));
const Panific = lazy(() => import("./pages/Panific"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const NotFound = lazy(() => import("./pages/NotFound"));
const BotImobiliarioFranca = lazy(() => import("./pages/BotImobiliarioFranca"));
const AtendimentoWhatsApp = lazy(() => import("./pages/AtendimentoWhatsApp"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p role="status">Carregando…</p>}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/familycare" element={<FamilyCare />} />
          <Route path="/projetos/familycare" element={<FamilyCare />} />
          <Route path="/panific" element={<Panific />} />
          <Route path="/projetos/:slug" element={<ProjectDetails />} />
          <Route path="/bot-imobiliario-franca" element={<BotImobiliarioFranca />} />
          <Route path="/atendimento-whatsapp" element={<AtendimentoWhatsApp />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
