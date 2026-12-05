import { Brand } from './components/Brand';
import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

const DashboardLayout = React.lazy(() => import('./components/DashboardLayout').then(({ DashboardLayout }) => ({ default: DashboardLayout })));
const Auth = React.lazy(() => import('./pages/Auth').then(({ Auth }) => ({ default: Auth })));
const Landing = React.lazy(() => import('./pages/Landing').then(({ Landing }) => ({ default: Landing })));
const About = React.lazy(() => import('./pages/About').then(({ About }) => ({ default: About })));
const Dashboard = React.lazy(() => import('./pages/Dashboard').then(({ Dashboard }) => ({ default: Dashboard })));
const Chat = React.lazy(() => import('./pages/Chat').then(({ Chat }) => ({ default: Chat })));
const Resume = React.lazy(() => import('./pages/Resume').then(({ Resume }) => ({ default: Resume })));
const JdMatch = React.lazy(() => import('./pages/JdMatch').then(({ JdMatch }) => ({ default: JdMatch })));
const Roadmaps = React.lazy(() => import('./pages/Roadmaps').then(({ Roadmaps }) => ({ default: Roadmaps })));
const Projects = React.lazy(() => import('./pages/Projects').then(({ Projects }) => ({ default: Projects })));
const Interviews = React.lazy(() => import('./pages/Interviews').then(({ Interviews }) => ({ default: Interviews })));
const Onboarding = React.lazy(() => import('./pages/Onboarding').then(({ Onboarding }) => ({ default: Onboarding })));
const Profile = React.lazy(() => import('./pages/Profile').then(({ Profile }) => ({ default: Profile })));
const Outreach = React.lazy(() => import('./pages/Outreach').then(({ Outreach }) => ({ default: Outreach })));
const CodingChallenge = React.lazy(() => import('./pages/CodingChallenge').then(({ CodingChallenge }) => ({ default: CodingChallenge })));
const Compensation = React.lazy(() => import('./pages/Compensation').then(({ Compensation }) => ({ default: Compensation })));
const PublicPortfolio = React.lazy(() => import('./pages/PublicPortfolio').then(({ PublicPortfolio }) => ({ default: PublicPortfolio })));

const RouteLoader: React.FC = () => (
  <div
    className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center"
    role="status"
    aria-label="Loading page"
  >
    <Brand size={44} />
  </div>
);

// Global Error Boundary
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App uncaught render error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-paper text-ink flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[var(--brand-primary)]/15 border border-[var(--brand-primary)]/30 flex items-center justify-center text-[var(--brand-primary)] text-xl font-bold">
            !
          </div>
          <h2 className="text-xl font-bold">Something went wrong</h2>
          <p className="text-sm text-muted max-w-md">
            {this.state.error?.message || 'An unexpected rendering error occurred.'}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.href = '/dashboard';
            }}
            className="px-4 py-2 bg-[var(--brand-primary)] text-white text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
          >
            Reload Dashboard
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Private Route Guard Component
const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <RouteLoader />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (user.onboardingCompleted === false) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
};

// Onboarding Route Guard Component
const OnboardingRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <RouteLoader />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (user.onboardingCompleted === true) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ErrorBoundary>
            <Suspense fallback={<RouteLoader />}>
              <Routes>
                {/* Public Home Landing Page */}
                <Route path="/" element={<Landing />} />
                <Route path="/about" element={<About />} />

                {/* Public Auth Routes */}
                <Route path="/auth" element={<Auth />} />

                {/* Public Developer Profile Portfolio */}
                <Route path="/p/:username" element={<PublicPortfolio />} />
                <Route path="/portfolio/:username" element={<PublicPortfolio />} />

                {/* Onboarding Flow Page */}
                <Route
                  path="/onboarding"
                  element={
                    <OnboardingRoute>
                      <Onboarding />
                    </OnboardingRoute>
                  }
                />

                {/* Secure Dashboard Shell */}
                <Route
                  path="/dashboard"
                  element={
                    <PrivateRoute>
                      <DashboardLayout />
                    </PrivateRoute>
                  }
                >
                  <Route index element={<Dashboard />} />
                  <Route path="chat" element={<Chat />} />
                  <Route path="resume" element={<Resume />} />
                  <Route path="jd-match" element={<JdMatch />} />
                  <Route path="roadmaps" element={<Roadmaps />} />
                  <Route path="learning" element={<Roadmaps />} />
                  <Route path="projects" element={<Projects />} />
                  <Route path="interviews" element={<Interviews />} />
                  <Route path="coding" element={<CodingChallenge />} />
                  <Route path="outreach" element={<Outreach />} />
                  <Route path="compensation" element={<Compensation />} />
                  <Route path="profile" element={<Profile />} />
                </Route>

                {/* Fallback Catch-all Route */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
