import React, { useState } from 'react';
import { PenTool, CheckCircle, XCircle, ArrowRight, FileText } from 'lucide-react';
import { simulateDigitalSignature } from '../utils/cryptoUtils';

const DigitalSignature: React.FC = () => {
  const [docText, setDocText] = useState('');
  const [signedDoc, setSignedDoc] = useState<{text: string, signature: string} | null>(null);
  const [verificationResult, setVerificationResult] = useState<'valid' | 'invalid' | null>(null);

  const handleSign = () => {
    if (!docText) return;
    const signature = simulateDigitalSignature(docText);
    setSignedDoc({ text: docText, signature });
    setVerificationResult(null);
  };

  const handleTamper = () => {
    if (signedDoc) {
      setSignedDoc({
        ...signedDoc,
        text: signedDoc.text + ' (改ざん済)'
      });
      setVerificationResult(null);
    }
  };

  const handleVerify = () => {
    if (!signedDoc) return;
    const expectedSig = simulateDigitalSignature(signedDoc.text);
    if (expectedSig === signedDoc.signature) {
      setVerificationResult('valid');
    } else {
      setVerificationResult('invalid');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
       <div className="bg-orange-100 border-l-4 border-orange-500 p-4 text-orange-800">
        <p className="font-bold mb-1">デジタル署名体験</p>
        <p className="text-sm">文書に「署名」をして、内容が改ざんされていないか「検証」してみましょう。</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-start">
        {/* Step 1: Create & Sign */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-orange-100 relative">
          <div className="absolute -top-3 -left-3 bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow">1</div>
          <h3 className="font-bold text-orange-800 mb-4 flex items-center gap-2"><PenTool size={18}/> 文書作成・署名</h3>
          <textarea 
            value={docText}
            onChange={(e) => {
                setDocText(e.target.value);
                setSignedDoc(null);
                setVerificationResult(null);
            }}
            placeholder="契約書の内容など..."
            className="w-full h-32 p-3 border border-orange-200 rounded-lg mb-4 bg-orange-50 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none text-sm"
          />
          <button 
            onClick={handleSign}
            disabled={!docText}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white py-2 rounded-lg font-bold transition shadow"
          >
            秘密鍵で署名する
          </button>
        </div>

        {/* Arrow */}
        <div className="hidden md:flex justify-center items-center h-full pt-20 text-orange-300">
          <ArrowRight size={40} />
        </div>

        {/* Step 2: Verify */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-orange-100 relative md:col-start-3">
          <div className="absolute -top-3 -left-3 bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow">2</div>
          <h3 className="font-bold text-orange-800 mb-4 flex items-center gap-2"><CheckCircle size={18}/> 検証 (受信者)</h3>
          
          {signedDoc ? (
            <div className="space-y-4">
              <div className="bg-slate-50 p-3 rounded border border-slate-200">
                <div className="text-xs text-slate-500 font-bold mb-1">受信した文書</div>
                <div className="text-sm text-slate-800">{signedDoc.text}</div>
              </div>
              <div className="bg-slate-50 p-3 rounded border border-slate-200 overflow-hidden">
                <div className="text-xs text-slate-500 font-bold mb-1">付与された署名</div>
                <div className="text-xs font-mono text-slate-600 break-all">{signedDoc.signature}</div>
              </div>

              <div className="flex gap-2">
                 <button 
                  onClick={handleTamper}
                  className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 py-2 rounded font-bold text-sm transition"
                >
                  😈 改ざんする
                </button>
                <button 
                  onClick={handleVerify}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded font-bold text-sm transition shadow"
                >
                  公開鍵で検証
                </button>
              </div>

              {verificationResult && (
                <div className={`p-4 rounded-xl flex items-center gap-3 animate-pulse ${verificationResult === 'valid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {verificationResult === 'valid' ? <CheckCircle size={24} /> : <XCircle size={24} />}
                  <div>
                    <p className="font-bold">{verificationResult === 'valid' ? '検証成功: 本物です' : '検証失敗: 改ざんの疑い'}</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="h-40 flex items-center justify-center text-gray-400 text-sm">
              左のパネルで署名してください
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DigitalSignature;