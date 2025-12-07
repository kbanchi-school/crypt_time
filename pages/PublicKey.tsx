import React, { useState, useRef, useEffect } from 'react';
import { Send, Key, Shield, Eye, EyeOff } from 'lucide-react';
import { useMultiKeyPress } from '../hooks/useMultiKeyPress';
import { simulatePublicKeyEncrypt } from '../utils/cryptoUtils';

const PublicKey: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{text: string, encrypted: string}>>([]);
  const [revealed, setRevealed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const encrypted = simulatePublicKeyEncrypt(input);
    setMessages([...messages, { text: input, encrypted }]);
    setInput('');
  };

  const handleReveal = () => {
    if (messages.length > 0) {
        setRevealed(prev => !prev);
    }
  };

  // Shortcut Shift+S+C
  useMultiKeyPress(['shift', 's', 'c'], () => setRevealed(true));

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="space-y-6 animate-fade-in h-[calc(100vh-140px)] flex flex-col">
       <div className="bg-orange-100 border-l-4 border-orange-500 p-4 text-orange-800 shrink-0">
        <p className="font-bold mb-1">公開鍵チャット</p>
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>メッセージを送ると、相手の<span className="font-bold">「公開鍵」</span>で自動的に暗号化されます。</li>
        </ul>
      </div>

      <div className="flex-grow bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col border border-orange-100">
        <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center space-x-2 text-slate-600">
            <Shield size={18} />
            <span className="font-mono text-sm">Receiver's Public Key: 0x9A...F2</span>
          </div>
          <div className={`text-xs px-2 py-1 rounded font-bold ${revealed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {revealed ? '秘密鍵で復号中' : '暗号化通信中'}
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-400 mt-10">
              <p>メッセージを入力してください...</p>
            </div>
          )}
          {messages.map((msg, idx) => (
            <div key={idx} className="flex flex-col items-end space-y-1">
              <div className={`max-w-[80%] p-4 rounded-2xl rounded-tr-none shadow-sm transition-all duration-500 ${revealed ? 'bg-green-500 text-white' : 'bg-slate-600 text-slate-100 font-mono text-xs break-all'}`}>
                {revealed ? msg.text : msg.encrypted}
              </div>
              <span className="text-xs text-gray-400">
                {revealed ? 'Decrypted with Private Key' : 'Encrypted with Public Key'}
              </span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-orange-100 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="秘密のメッセージを入力..."
            className="flex-grow px-4 py-3 rounded-xl border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-orange-50 transition"
          />
          <button 
            type="submit" 
            className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-xl shadow transition"
            disabled={!input.trim()}
          >
            <Send size={20} />
          </button>
        </form>
      </div>

      <div className="text-center shrink-0">
         <button 
            onClick={() => setRevealed(!revealed)}
            className={`text-sm flex items-center justify-center gap-2 mx-auto px-4 py-2 rounded-full border ${revealed ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-gray-200 text-gray-500'}`}
         >
           {revealed ? <EyeOff size={16}/> : <Eye size={16}/>}
           <span>{revealed ? '暗号文に戻す' : '手動で秘密鍵を使う'}</span>
         </button>
      </div>
    </div>
  );
};

export default PublicKey;