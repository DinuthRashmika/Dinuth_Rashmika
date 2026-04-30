import { Flag, Rocket, Trophy, Target } from 'lucide-react';

const CareerPlan = () => {
  const plans = [
    {
      term: 'Current State',
      title: 'Foundation & Learning',
      time: 'Present',
      icon: <Target className="text-blue-400" />,
      color: 'from-blue-500 to-blue-600',
      goals: ['Mastering React and Tailwind CSS', 'Building foundational full-stack projects', 'Improving problem-solving and algorithmic thinking']
    },
    {
      term: 'Short Term',
      title: 'Skill Enhancement',
      time: '0 - 6 Months',
      icon: <Flag className="text-green-400" />,
      color: 'from-green-500 to-green-600',
      goals: ['Deep dive into advanced React concepts and Next.js', 'Improve backend skills with Node.js and Databases', 'Contribute to open-source projects']
    },
    {
      term: 'Medium Term',
      title: 'Professional Experience',
      time: '6 - 18 Months',
      icon: <Rocket className="text-purple-400" />,
      color: 'from-purple-500 to-purple-600',
      goals: ['Secure a Software Engineering Internship', 'Complete complex real-world client projects', 'Gain certification in cloud technologies (e.g., AWS)']
    },
    {
      term: 'Long Term',
      title: 'Industry Leadership',
      time: '2 - 5 Years',
      icon: <Trophy className="text-yellow-400" />,
      color: 'from-yellow-500 to-yellow-600',
      goals: ['Become a Mid-Level/Senior Software Engineer', 'Lead development teams on scalable products', 'Architect large-scale enterprise systems']
    }
  ];

  return (
    <section id="career" className="section-padding relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-purple-400 font-medium uppercase tracking-wider text-sm">Roadmap</h2>
          <h3 className="text-3xl md:text-5xl font-bold font-heading">Career Development Plan</h3>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-yellow-500 opacity-20 transform md:-translate-x-1/2 rounded-full" />

          <div className="space-y-12">
            {plans.map((plan, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} gap-8 group`}>
                
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-surface border-4 border-background flex items-center justify-center transform -translate-x-1/2 mt-6 z-10 group-hover:scale-125 transition-transform duration-300">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${plan.color}`} />
                </div>

                {/* Content Card */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 relative">
                  <div className={`glass-card p-8 hover:-translate-y-2 transition-all duration-300 ${index % 2 === 0 ? 'md:ml-12' : 'md:mr-12'}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-surface rounded-lg">
                        {plan.icon}
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-text-muted block mb-1">{plan.term} • {plan.time}</span>
                        <h4 className="text-2xl font-bold font-heading text-white">{plan.title}</h4>
                      </div>
                    </div>
                    
                    <ul className="space-y-3 mt-6">
                      {plan.goals.map((goal, i) => (
                        <li key={i} className="flex items-start gap-3 text-text-muted">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerPlan;
