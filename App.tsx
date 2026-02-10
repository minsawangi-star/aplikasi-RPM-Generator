import React, { useState } from 'react';
import { RPMForm } from './components/RPMForm';
import { RPMPreview } from './components/RPMPreview';
import { RPMData, ValidationResult } from './types';
import { generateRPMContent } from './services/generator';
import { validateFile } from './services/validator';
import { FileCheck, PenTool, UploadCloud, AlertTriangle, CheckCircle, XCircle, Sparkles, BrainCircuit } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'generator' | 'validator'>('generator');
  const [loading, setLoading] = useState(false);
  const [generatedData, setGeneratedData] = useState<RPMData | null>(null);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  
  const [formData, setFormData] = useState<Partial<RPMData>>({
    satuanPendidikan: 'MIN 1 Banyuwangi',
    namaGuru: '',
    nipGuru: '',
    jenjang: 'SD',
    kelas: '4',
    modelPembelajaran: [],
    dimensiProfil: [],
    pancaCinta: []
  });

  const handleGenerate = async () => {
    // Basic Validation
    if (!formData.namaGuru || !formData.mapel || !formData.cp) {
      alert("Mohon lengkapi data utama (Nama Guru, Mapel, CP)!");
      return;
    }
    setLoading(true);
    try {
      const result = await generateRPMContent(formData);
      setGeneratedData(result);
    } catch (error) {
      alert("Gagal menyusun RPP. Silakan coba lagi.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setLoading(true);
    try {
      const result = await validateFile(file);
      setValidationResult(result);
    } catch (err) {
      alert("Gagal membaca file. Pastikan format .docx");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-green-800 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
             <img src="https://i.imghippo.com/files/nrnU9752iR.png" alt="Logo" className="h-10 w-auto bg-white rounded p-1" />
             <div>
                <h1 className="text-xl font-bold">Generator RPM MIN 1 Banyuwangi</h1>
                <p className="text-xs text-green-200">Kurikulum Merdeka - Pembelajaran Mendalam</p>
             </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('generator')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${activeTab === 'generator' ? 'bg-white text-green-900 font-bold' : 'bg-green-900 text-gray-300'}`}
            >
              <PenTool size={18} /> Generator
            </button>
            <button 
              onClick={() => setActiveTab('validator')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${activeTab === 'validator' ? 'bg-white text-green-900 font-bold' : 'bg-green-900 text-gray-300'}`}
            >
              <FileCheck size={18} /> Validator
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 md:p-8">
        {activeTab === 'generator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
               <RPMForm 
                data={formData} 
                onChange={setFormData} 
                onSubmit={handleGenerate} 
                loading={loading}
              />
            </div>
            <div>
              {generatedData ? (
                <RPMPreview data={generatedData} />
              ) : (
                <div className="h-full flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-12 text-gray-400">
                  <div className="text-center">
                    <PenTool size={48} className="mx-auto mb-4 opacity-50" />
                    <p>Isi formulir dan klik Generate untuk melihat hasil.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'validator' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow border-2 border-dashed border-gray-300 text-center mb-8">
               <UploadCloud size={48} className="mx-auto text-green-600 mb-4" />
               <h2 className="text-xl font-bold mb-2">Upload RPP (.docx)</h2>
               <p className="text-gray-500 mb-4">Sistem akan mengecek kelengkapan komponen CP, TP, Asesmen, dan Rubrik.</p>
               <input 
                 type="file" 
                 accept=".docx" 
                 onChange={handleFileUpload}
                 className="block w-full text-sm text-slate-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-green-50 file:text-green-700
                    hover:file:bg-green-100
                  "
               />
               {loading && <p className="mt-4 text-green-600 font-bold animate-pulse flex items-center justify-center gap-2"><Sparkles className="animate-spin" size={20}/> Gemini AI sedang menganalisis dokumen...</p>}
            </div>

            {validationResult && (
              <div className="space-y-6">
                
                {/* AI Insight Card */}
                {validationResult.aiAnalysis && (
                   <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border border-indigo-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <BrainCircuit className="text-indigo-600" size={24} />
                        <h3 className="font-bold text-lg text-indigo-900">Analisis Cerdas Gemini AI</h3>
                        <span className="ml-auto bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">Score: {validationResult.aiAnalysis.qualityScore}/100</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                         <div className="bg-white p-3 rounded border border-indigo-100">
                            <strong className="block text-indigo-700 mb-1">Cek Student Centered:</strong>
                            <p className="text-gray-700">{validationResult.aiAnalysis.studentCenteredCheck}</p>
                         </div>
                         <div className="bg-white p-3 rounded border border-indigo-100">
                            <strong className="block text-indigo-700 mb-1">Cek Pembelajaran Mendalam:</strong>
                            <p className="text-gray-700">{validationResult.aiAnalysis.deepLearningCheck}</p>
                         </div>
                      </div>
                      <div className="mt-4 bg-white p-3 rounded border border-indigo-100 text-sm">
                         <strong className="block text-indigo-700 mb-1">Saran Perbaikan:</strong>
                         <p className="text-gray-700 italic">"{validationResult.aiAnalysis.improvementSuggestions}"</p>
                      </div>
                   </div>
                )}

                <div className="bg-white p-6 rounded-lg shadow space-y-6">
                  <div className={`p-4 rounded-lg flex items-center gap-4 ${
                    validationResult.status === 'VALID' ? 'bg-green-100 text-green-800' : 
                    validationResult.status === 'TIDAK SAH' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {validationResult.status === 'VALID' ? <CheckCircle size={32} /> : 
                      validationResult.status === 'TIDAK SAH' ? <XCircle size={32} /> : <AlertTriangle size={32} />}
                    <div>
                      <h3 className="font-bold text-lg">STATUS: {validationResult.status}</h3>
                      <p className="text-sm">Hasil validasi sistem (Aturan + AI).</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded border">
                      <h4 className="font-bold text-green-700 mb-2">Kekuatan</h4>
                      <ul className="list-disc pl-4 text-xs space-y-1">
                        {validationResult.summary.strength.map((s, i) => <li key={i}>{s}</li>)}
                        {validationResult.summary.strength.length === 0 && <li>-</li>}
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-4 rounded border">
                      <h4 className="font-bold text-red-700 mb-2">Kelemahan</h4>
                      <ul className="list-disc pl-4 text-xs space-y-1">
                        {validationResult.summary.weakness.map((s, i) => <li key={i}>{s}</li>)}
                        {validationResult.summary.weakness.length === 0 && <li>-</li>}
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-4 rounded border">
                      <h4 className="font-bold text-yellow-700 mb-2">Perhatian</h4>
                      <ul className="list-disc pl-4 text-xs space-y-1">
                        {validationResult.summary.attention.map((s, i) => <li key={i}>{s}</li>)}
                        {validationResult.summary.attention.length === 0 && <li>-</li>}
                      </ul>
                    </div>
                  </div>

                  <table className="w-full border-collapse border border-gray-200 text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="border p-2 text-left">Komponen</th>
                        <th className="border p-2 text-center">Status</th>
                        <th className="border p-2 text-left">Catatan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {validationResult.components.map((comp, idx) => (
                        <tr key={idx}>
                          <td className="border p-2">{comp.name}</td>
                          <td className="border p-2 text-center">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                              comp.status === 'OK' ? 'bg-green-100 text-green-800' : 
                              comp.status === 'MISSING' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {comp.status}
                            </span>
                          </td>
                          <td className="border p-2">{comp.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;