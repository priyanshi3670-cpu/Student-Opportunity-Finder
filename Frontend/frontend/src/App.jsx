import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategorySection from './components/CategorySection';
import FeaturedOpportunities from './components/FeaturedOpportunities';
import AIFeatures from './components/AIFeatures';
import TrackerSection from './components/TrackerSection';
import CalendarSection from './components/CalendarSection';
import CommunitySection from './components/CommunitySection';
import BlogSection from './components/BlogSection';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import ExplorePage from './pages/ExplorePage';
import DashboardLayout from './components/dashboard/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import CalendarPage from './pages/CalendarPage';
import TrackerPage from './pages/TrackerPage';
import SavedPage from './pages/SavedPage';
import ProfilePage from './pages/ProfilePage';
import SubmitPage from './pages/SubmitPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import AIResumePage from './pages/AIResumePage';
import RoadmapPage from './pages/RoadmapPage';
import CommunityPage from './pages/CommunityPage';
import BlogPage from './pages/BlogPage';
import BlogDetailsPage from './pages/BlogDetailsPage';
import EmployerLayout from './components/employer/EmployerLayout';
import EmployerDashboard from './pages/employer/EmployerDashboard';
import PostOpportunityPage from './pages/employer/PostOpportunityPage';
import ManageOpportunitiesPage from './pages/employer/ManageOpportunitiesPage';
import EmployerAnalyticsPage from './pages/employer/EmployerAnalyticsPage';
import EmployerProfile from './pages/employer/EmployerProfile';
import { AuthProvider } from './context/AuthContext';

// Simple Home component wrapper
const Home = () => (
  <main>
    <HeroSection />
    <CategorySection />
    <FeaturedOpportunities />
    <AIFeatures />
    <TrackerSection />
    <CalendarSection />
    <CommunitySection />
    <BlogSection />
    <HowItWorks />
    <Testimonials />
    <CallToAction />
  </main>
);

// Layout for public pages
const MainLayout = ({ children }) => (
  <div className="min-h-screen bg-dark-950 text-white overflow-x-hidden pt-16 lg:pt-20">
    <Navbar />
    {children}
    <Footer />
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes with Navbar & Footer */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/explore" element={<MainLayout><ExplorePage /></MainLayout>} />
          <Route path="/submit" element={<MainLayout><SubmitPage /></MainLayout>} />
          <Route path="/resume-analyzer" element={<MainLayout><AIResumePage /></MainLayout>} />
          <Route path="/roadmap" element={<MainLayout><RoadmapPage /></MainLayout>} />
          <Route path="/community" element={<MainLayout><CommunityPage /></MainLayout>} />
          <Route path="/blogs" element={<MainLayout><BlogPage /></MainLayout>} />
          <Route path="/blog" element={<MainLayout><BlogPage /></MainLayout>} />
          <Route path="/blogs/:id" element={<MainLayout><BlogDetailsPage /></MainLayout>} />
          <Route path="/blog/:id" element={<MainLayout><BlogDetailsPage /></MainLayout>} />
          
          {/* Full-Screen Standalone Auth Routes */}
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Dashboard Routes with specialized Sidebar Layout */}
          <Route path="/dashboard/*" element={
            <DashboardLayout>
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/tracker" element={<TrackerPage />} />
                <Route path="/saved" element={<SavedPage />} />
                <Route path="/profile" element={<ProfilePage />} />
              </Routes>
            </DashboardLayout>
          } />

          {/* Employer Portal Routes with specialized Sidebar Layout */}
          <Route path="/employer/*" element={
            <EmployerLayout>
              <Routes>
                <Route path="/" element={<EmployerDashboard />} />
                <Route path="/post" element={<PostOpportunityPage />} />
                <Route path="/manage" element={<ManageOpportunitiesPage />} />
                <Route path="/analytics" element={<EmployerAnalyticsPage />} />
                <Route path="/profile" element={<EmployerProfile />} />
              </Routes>
            </EmployerLayout>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
