import React from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, ShieldCheck } from 'lucide-react';

const Top: React.FC = () => {
  const navigate = useNavigate();

  const MenuButton = ({ 
    title, 
    path, 
    icon: Icon, 
    desc 
  }: { 
    title: string; 
    path: string; 
    icon: React.ElementType; 
    desc: string; 
  }) => (
    <button
      onClick={() => navigate(path)}
      className="bg-white border-2 border-orange-100 hover:border-orange-400 hover:shadow-lg rounded-xl p-6 flex flex-col items-center text-center transition-all duration-300 group h-full w-full"
    >
      <div className="bg-orange-100 text-orange-500 p-4 rounded-full mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
        <Icon size={48} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-bold text-orange-800 mb-2">{title}</h3>
      <p className="text-sm text-orange-600 leading-relaxed">{desc}</p>
    </button>
  );

  return (
    <div className="flex flex-col items-center justify-center space-y-8 animate-fade-in">
      <div className="text-center max-w-2xl mb-8">
        <p className="text-lg text-orange-700">
          インターネットの世界で大切な「秘密を守る技術」を体験してみよう！
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        <MenuButton 
          title="共通鍵暗号" 
          path="/common-key" 
          icon={KeyRound}
          desc="一つの鍵で閉めて、同じ鍵で開ける。基本の暗号だよ。"
        />
        <MenuButton 
          title="公開鍵暗号" 
          path="/public-key" 
          icon={ShieldCheck}
          desc="みんなに配る鍵と、自分だけの秘密の鍵を使うよ。"
        />
      </div>
    </div>
  );
};

export default Top;