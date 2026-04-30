import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';

const Certificate = () => {
  return (
    <section id="certificate" className="section-padding relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-yellow-400 font-medium uppercase tracking-wider text-sm">Proof of Knowledge</h2>
          <h3 className="text-3xl md:text-5xl font-bold font-heading">Recent Certification</h3>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto glass-card rounded-3xl overflow-hidden border border-border group">
          <div className="grid lg:grid-cols-2">
            
            {/* Image Placeholder */}
            <div className="relative h-64 lg:h-auto bg-surface flex items-center justify-center p-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 group-hover:scale-105 transition-transform duration-700" />
              
              {/* Fallback visual if no image provided */}
              <div className="relative z-10 w-full h-full border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center text-text-muted bg-background/50">
                <Award size={48} className="text-yellow-400 mb-4 opacity-80" />
                <p className="font-medium">Certificate Image Preview</p>
                <p className="text-sm mt-2 opacity-60">(Upload your certificate image here)</p>
              </div>
            </div>

            {/* Certificate Details */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface text-yellow-400 text-sm font-medium mb-6 w-fit border border-yellow-400/20">
                <ShieldCheck size={16} />
                Verified Credential
              </div>

              <h4 className="text-3xl font-bold font-heading text-white mb-4 leading-tight">
                Advanced React and Next.js Development
              </h4>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-text-muted">
                  <div className="p-2 rounded-lg bg-surface"><Award size={18} className="text-primary-light" /></div>
                  <span className="font-medium text-white">Platform:</span>
                  <span>Coursera / Udemy</span>
                </div>
                <div className="flex items-center gap-3 text-text-muted">
                  <div className="p-2 rounded-lg bg-surface"><Calendar size={18} className="text-secondary" /></div>
                  <span className="font-medium text-white">Completed:</span>
                  <span>August 2023</span>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                <h5 className="font-bold text-white">Key Learnings:</h5>
                <ul className="space-y-2 text-text-muted">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
                    <span>State management with Context API and Redux Toolkit.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
                    <span>Server-side rendering (SSR) and Static Site Generation (SSG).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-400 flex-shrink-0" />
                    <span>Performance optimization and modern routing strategies.</span>
                  </li>
                </ul>
              </div>

              <button className="px-6 py-3 rounded-xl bg-surface hover:bg-surface-hover border border-border text-white font-medium flex items-center justify-center gap-2 transition-all w-full sm:w-auto hover:border-primary/50">
                View Certificate <ExternalLink size={18} />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificate;
