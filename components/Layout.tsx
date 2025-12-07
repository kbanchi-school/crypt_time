import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Key, Home, Lock, PenTool } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isTop = location.pathname === '/';

  return (
    <div className="min-h-screen bg-orange-50 text-orange-900 font-sans flex flex-col">
      <header className="bg-orange-500 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="bg-white p-2 rounded-full text-orange-500">
              <Lock size={20} />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">あんごうタイム</h1>
          </div>
          {!isTop && (
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-1 text-sm bg-orange-600 hover:bg-orange-700 px-3 py-1.5 rounded transition"
            >
              <Home size={16} />
              <span>Topへ</span>
            </button>
          )}
        </div>
      </header>

      <main className="flex-grow max-w-4xl mx-auto w-full p-4 md:p-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-orange-800 border-b-4 border-orange-200 inline-block pb-1">
            {title}
          </h2>
        </div>
        {children}
      </main>

      <footer className="bg-orange-100 text-orange-600 p-6 text-center text-sm">
        <p>© 2025 あんごうタイム - 暗号を学ぼう</p>
      </footer>
    </div>
  );
};

export default Layout;