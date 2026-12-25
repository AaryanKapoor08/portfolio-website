import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";

const Research = lazy(() => import("./pages/Research.tsx"));

// Client-side navigation keeps the old scroll offset; reset it on page change
// unless we're heading to a "/#section" anchor (Index scrolls to that itself).
const ScrollOnRouteChange = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <NextThemesProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
    <BrowserRouter>
      <ScrollOnRouteChange />
      <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/research" element={<Research />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  </NextThemesProvider>
);

export default App;
