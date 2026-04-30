import { useState } from 'react';
import { ChevronDown, MessageSquare, FileText, Users, Briefcase, Zap, Target } from 'lucide-react';

const ReflectiveJournal = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const journals = [
    {
      title: 'Communication Skills',
      icon: <MessageSquare className="text-blue-400" />,
      content: 'I learned the importance of clear, concise communication both in technical discussions and team collaboration. I realized that my ability to listen actively greatly improved team synergy. Moving forward, this helps me articulate complex ideas to non-technical stakeholders effectively.'
    },
    {
      title: 'CV Writing & Presentation',
      icon: <FileText className="text-green-400" />,
      content: 'Crafting a professional CV taught me how to highlight my strengths and tailor my experience to specific roles. I understood that my previous CV lacked focus. Now, I can confidently present my skills to potential employers in a structured and impactful way.'
    },
    {
      title: 'Interview Skills',
      icon: <Users className="text-purple-400" />,
      content: 'Participating in mock interviews revealed my tendency to rush through technical explanations. I learned to pause, structure my thoughts, and communicate problem-solving steps clearly. This builds my confidence for future technical assessments.'
    },
    {
      title: 'Professional Etiquette',
      icon: <Briefcase className="text-yellow-400" />,
      content: 'Understanding workplace norms, email etiquette, and professional boundaries has been crucial. I discovered that small details in professionalism build long-term trust. This foundation will help me integrate smoothly into corporate environments.'
    },
    {
      title: 'Career Awareness',
      icon: <Target className="text-red-400" />,
      content: 'Researching industry trends opened my eyes to the vast opportunities within Software Engineering, specifically in cloud architecture. I recognized the need to specialize while maintaining a broad foundational knowledge.'
    },
    {
      title: 'Confidence Development',
      icon: <Zap className="text-orange-400" />,
      content: 'Stepping out of my comfort zone through presentations and leadership roles significantly boosted my self-belief. I learned that confidence is built through preparation and action, empowering me to take on challenging projects in the future.'
    }
  ];

  return (
    <section id="journal" className="section-padding relative bg-surface/50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-secondary font-medium uppercase tracking-wider text-sm">Insights & Growth</h2>
          <h3 className="text-3xl md:text-5xl font-bold font-heading">Reflective Journal</h3>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full" />
          <p className="text-text-muted mt-4">Key takeaways from my personal and professional development journey.</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {journals.map((journal, index) => (
            <div 
              key={index}
              className={`glass border transition-all duration-300 rounded-2xl overflow-hidden ${
                openIndex === index ? 'border-primary/50 shadow-[0_0_20px_rgba(59,130,246,0.1)]' : 'border-border hover:border-white/20'
              }`}
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-surface rounded-lg">
                    {journal.icon}
                  </div>
                  <h4 className="text-xl font-bold font-heading text-white">{journal.title}</h4>
                </div>
                <ChevronDown 
                  className={`text-text-muted transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180 text-primary' : ''
                  }`} 
                />
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 pt-2 text-text-muted leading-relaxed pl-20">
                  <div className="relative">
                    <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-transparent rounded-full opacity-50" />
                    {journal.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReflectiveJournal;
