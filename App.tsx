import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Top from './pages/Top';
import CommonKey from './pages/CommonKey';
import PublicKey from './pages/PublicKey';

const AppContent: React.FC = () => {
  const location = useLocation();

  let title = "メニュー";
  if (location.pathname === '/common-key') title = "共通鍵暗号";
  else if (location.pathname === '/public-key') title = "公開鍵暗号";

  return (
    <Layout title={title}>
      <Routes>
        <Route path="/" element={<Top />} />
        <Route path="/common-key" element={<CommonKey />} />
        <Route path="/public-key" element={<PublicKey />} />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;