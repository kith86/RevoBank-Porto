import { motion } from "motion/react";
import { 
  Mail, 
  Linkedin, 
  Database, 
  TrendingUp, 
  AlertTriangle, 
  CreditCard, 
  Users, 
  CheckCircle2,
  ExternalLink,
  ChevronRight
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] text-gray-900 font-sans selection:bg-indigo-200">
      {/* Header / Hero */}
      <header className="bg-white border-b border-gray-200 pt-20 pb-16 px-6 sm:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              Available for new opportunities
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-gray-900 mb-4">
              Andy Giovanni
            </h1>
            <p className="text-xl sm:text-2xl text-gray-500 font-light max-w-2xl mb-8">
              Data Analyst & Scientist specializing in customer segmentation, behavioral analysis, and actionable business insights.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="mailto:kithgiov86@gmail.com" 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-colors font-medium"
              >
                <Mail className="w-4 h-4" />
                Email Me
              </a>
              <a 
                href="https://www.linkedin.com/in/andy-giovanni-b72744151/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors font-medium"
              >
                <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 sm:px-12 lg:px-24 py-16 space-y-24">
        
        {/* Project Intro */}
        <section>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">RevoBank Customer Segmentation</h2>
            </div>
            
            <div className="prose prose-lg text-gray-600 max-w-none mb-8">
              <p>
                RevoBank is a fictional bank based in Indonesia providing credit card products. 
                The primary objective of this analysis was to identify behavioral patterns and segment customers 
                based on their transaction activity and risk profile. By combining user and card datasets, 
                we aimed to improve customer engagement, maximize transaction-based revenue, and minimize 
                financial losses arising from fraudulent activities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <Database className="w-6 h-6 text-blue-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Data Processing</h3>
                <p className="text-sm text-gray-500">Cleaned 5,599 records, handled missing values, standardized categorical data, and engineered features like DTI (Debt-to-Income).</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <Users className="w-6 h-6 text-emerald-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Clustering</h3>
                <p className="text-sm text-gray-500">Applied machine learning techniques to group customers into distinct behavioral segments based on RFM and Risk metrics.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <TrendingUp className="w-6 h-6 text-amber-500 mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Business Strategy</h3>
                <p className="text-sm text-gray-500">Translated data clusters into actionable strategies for credit limit adjustments, rewards, and cross-selling.</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Segmentation Results */}
        <section>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold tracking-tight mb-8">The Segments</h2>
            
            <div className="space-y-6">
              {/* Cluster 0 */}
              <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
                      Cluster 0
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">The Whales 💎</h3>
                    <p className="text-gray-500 mb-6">The Affluent Elite. Highest spending power and credit limit with very low risk.</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Avg Credit Limit</div>
                        <div className="font-mono text-lg font-medium text-gray-900">Rp 186.8M</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Total Spend</div>
                        <div className="font-mono text-lg font-medium text-gray-900">Rp 577.6M</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Frequency</div>
                        <div className="font-mono text-lg font-medium text-gray-900">715 Trx</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Risk (DTI)</div>
                        <div className="font-mono text-lg font-medium text-emerald-600">18% (Low)</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="w-full md:w-1/3 bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-500" />
                      Strategy
                    </h4>
                    <ul className="space-y-3 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Aggressive Limit Increase:</strong> Auto-increase limits to capture luxury spending.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Experience Rewards:</strong> VIP access (Golf, Airport Lounge) instead of cashback.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Cross-Sell:</strong> Target for Priority Banking and Wealth Management.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Cluster 1 */}
              <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
                      Cluster 1
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">The Regulars 🚀</h3>
                    <p className="text-gray-500 mb-6">The Loyal Engines. Highest engagement and steady cash flow driver.</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Avg Credit Limit</div>
                        <div className="font-mono text-lg font-medium text-gray-900">Rp 62.8M</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Total Spend</div>
                        <div className="font-mono text-lg font-medium text-gray-900">Rp 337.9M</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Frequency</div>
                        <div className="font-mono text-lg font-medium text-gray-900">511 Trx</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Risk (DTI)</div>
                        <div className="font-mono text-lg font-medium text-amber-600">25% (Med)</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="w-full md:w-1/3 bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                      Strategy
                    </h4>
                    <ul className="space-y-3 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Transaction Rewards:</strong> Point Multipliers (3x Points) for daily needs.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Interest Income:</strong> Offer Installment Programs (Cicilan).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Cross-Sell:</strong> Consumer Loans (KTA) or "Special Paylater Limit".</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Cluster 2 */}
              <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold uppercase tracking-wider mb-4">
                      Cluster 2
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">The Sleepers ⚠️</h3>
                    <p className="text-gray-500 mb-6">The Dormant Risk. Inactive users with high debt-to-income ratios.</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Avg Credit Limit</div>
                        <div className="font-mono text-lg font-medium text-gray-900">Rp 43.8M</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Total Spend</div>
                        <div className="font-mono text-lg font-medium text-gray-900">Rp 4.1M</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Recency</div>
                        <div className="font-mono text-lg font-medium text-rose-600">573 Days</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Risk (DTI)</div>
                        <div className="font-mono text-lg font-medium text-rose-600">30% (High)</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="w-full md:w-1/3 bg-gray-50 rounded-2xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-500" />
                      Strategy
                    </h4>
                    <ul className="space-y-3 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Risk Mitigation:</strong> Freeze or reduce limits to prevent bad debt.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Cost Control:</strong> Stop expensive rewards, focus on digital nudges.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Reactivation:</strong> Offer Debt Consolidation with lower interest rates.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Call to Action / Links */}
        <section className="pb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gray-900 rounded-3xl p-10 text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-4">View the Full Analysis</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              The complete data cleaning process, exploratory data analysis, and clustering models are available in the Google Colab notebook.
            </p>
            <a 
              href="https://colab.research.google.com/drive/1mYqf2jc-Fw53kybFciQCG-YC0HK8_22r?usp=sharing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition-colors font-semibold"
            >
              Open Google Colab
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12 px-6 sm:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Andy Giovanni. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:kithgiov86@gmail.com" className="text-gray-400 hover:text-gray-900 transition-colors">
              <span className="sr-only">Email</span>
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/andy-giovanni-b72744151/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0A66C2] transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
