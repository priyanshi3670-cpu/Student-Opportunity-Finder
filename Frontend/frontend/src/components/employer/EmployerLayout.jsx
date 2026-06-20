import Navbar from '../Navbar';
import EmployerSidebar from './EmployerSidebar';

const EmployerLayout = ({ children }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-dark-950 text-white">
      {/* Background styling */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/10 via-dark-950 to-dark-950 -z-20 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-900/10 via-transparent to-transparent -z-20 pointer-events-none" />

      {/* Reusing main Navbar for top global actions, but hiding its own internal nav items visually or keeping it simple */}
      <div className="fixed top-0 left-0 right-0 z-50">
         <Navbar />
      </div>

      <div className="flex w-full pt-16">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block shrink-0">
          <EmployerSidebar />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 h-[calc(100vh-64px)] overflow-y-auto custom-scrollbar relative pb-12">
          {children}
        </main>
      </div>
    </div>
  );
};

export default EmployerLayout;
