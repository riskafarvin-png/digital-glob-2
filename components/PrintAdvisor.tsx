
import React, { useState } from 'react';
import { getPrintRecommendation } from '../services/geminiService';
import { RecommendationRequest, AIRecommendation } from '../types';

const PrintAdvisor: React.FC = () => {
  const [request, setRequest] = useState<RecommendationRequest>({
    useCase: '',
    quantity: '1-10',
    budget: 'Economy'
  });
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await getPrintRecommendation(request);
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <section id="advisor" className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
              Not sure which printing <br/>
              <span className="text-blue-600">technique is right for you?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Tell our AI Advisor about your project, and we'll recommend the best 
              cost-effective and high-quality method for your specific needs.
            </p>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-lg space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">What are you printing?</label>
                <textarea 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="e.g. 50 shirts for a marathon event..."
                  rows={3}
                  value={request.useCase}
                  onChange={e => setRequest({...request, useCase: e.target.value})}
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity Range</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={request.quantity}
                    onChange={e => setRequest({...request, quantity: e.target.value})}
                  >
                    <option>1-10</option>
                    <option>11-100</option>
                    <option>101-500</option>
                    <option>500+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Level</label>
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={request.budget}
                    onChange={e => setRequest({...request, budget: e.target.value})}
                  >
                    <option>Economy</option>
                    <option>Standard</option>
                    <option>Premium</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-md ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'}`}
              >
                {loading ? 'Consulting Experts...' : 'Get AI Recommendation'}
              </button>
            </form>
          </div>

          <div className="min-h-[400px] flex items-center justify-center">
            {!recommendation && !loading && (
              <div className="text-center p-8 bg-white/50 border-2 border-dashed border-gray-300 rounded-3xl">
                <div className="text-6xl mb-4">💡</div>
                <h3 className="text-xl font-bold text-gray-500">Your custom recommendation will appear here</h3>
              </div>
            )}
            
            {loading && (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-blue-600 font-semibold">Analyzing your requirements...</p>
              </div>
            )}

            {recommendation && !loading && (
              <div className="bg-white p-10 rounded-3xl shadow-xl border-t-8 border-blue-600 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">✨</div>
                  <h3 className="text-2xl font-bold text-gray-900">Expert Verdict</h3>
                </div>
                
                <div className="mb-6">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Recommended Process</span>
                  <div className="text-3xl font-black text-gray-900 mt-1">{recommendation.recommendedService}</div>
                </div>

                <div className="mb-8">
                  <p className="text-gray-700 leading-relaxed italic">
                    "{recommendation.reasoning}"
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-bold text-gray-500 uppercase">Success Tips</p>
                  {recommendation.tips.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs mt-0.5 font-bold">✓</div>
                      <p className="text-gray-600 text-sm">{tip}</p>
                    </div>
                  ))}
                </div>

                <button className="mt-10 w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors">
                  Contact Specialist
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrintAdvisor;
