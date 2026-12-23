import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { usePageVisibility } from './hooks/useQueries';
import Header from './components/Header';
import Footer from './components/Footer';
import VisitTracker from './components/VisitTracker';
import Accueil from './pages/Accueil';
import Services from './pages/Services';
import Realisations from './pages/Realisations';
import Contact from './pages/Contact';
import Admin from './pages/Admin';

// Layout component with Header and Footer
function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// Public layout with visit tracking
function PublicLayout() {
  return (
    <>
      <VisitTracker />
      <Outlet />
    </>
  );
}

// Root route with layout
const rootRoute = createRootRoute({
  component: Layout,
});

// Public routes wrapper
const publicRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'public',
  component: PublicLayout,
});

// Define all page routes
const accueilRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: '/',
  component: Accueil,
});

const servicesRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: '/services',
  component: Services,
});

const realisationsRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: '/realisations',
  component: Realisations,
});

const contactRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: '/contact',
  component: Contact,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin1109',
  component: Admin,
});

// Create route tree
const routeTree = rootRoute.addChildren([
  publicRoute.addChildren([
    accueilRoute,
    servicesRoute,
    realisationsRoute,
    contactRoute,
  ]),
  adminRoute,
]);

// Create router instance
const router = createRouter({ routeTree });

// Type declaration for router
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
