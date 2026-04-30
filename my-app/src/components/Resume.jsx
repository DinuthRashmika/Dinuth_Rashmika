import { GraduationCap, Briefcase, Code, Award, Download } from 'lucide-react';

const Resume = () => {
  const education = [
    {
      degree: 'BSc (Hons) in Software Engineering',
      institution: 'University / Institute Name',
      year: '2022 - Present',
      desc: 'Focusing on software architecture, full-stack development, and data structures. Actively participating in tech clubs and hackathons.'
    },
    {
      degree: 'Advanced Level',
      institution: 'High School Name',
      year: '2019 - 2021',
      desc: 'Completed studies with a focus on Mathematics and IT.'
    }
  ];

  const experience = [
    {
      role: 'Freelance Web Developer',
      company: 'Self-Employed',
      year: '2023 - Present',
      desc: 'Designed and developed responsive websites for local businesses using React and Tailwind CSS. Improved site performance and SEO.'
    },
    {
      role: 'Open Source Contributor',
      company: 'GitHub',
      year: '2023 - Present',
      desc: 'Contributed to various open-source projects, fixing bugs and adding minor features to improve community tools.'
    }
  ];

  const skills = [
    { name: 'JavaScript / TypeScript', level: 90 },
    { name: 'React.js / Next.js', level: 85 },
    { name: 'Node.js / Express', level: 75 },
    { name: 'HTML / CSS / Tailwind', level: 95 },
    { name: 'SQL / MongoDB', level: 70 },
    { name: 'Git / Docker', level: 80 }
  ];

  return (
    <section id="resume" className="section-padding relative bg-surface/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div className="text-center md:text-left space-y-4">
            <h2 className="text-primary font-medium uppercase tracking-wider text-sm">Curriculum Vitae</h2>
            <h3 className="text-3xl md:text-5xl font-bold font-heading">Resume</h3>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-blue-400 rounded-full mx-auto md:mx-0" />
          </div>
          
          <button className="px-6 py-3 rounded-xl bg-primary hover:bg-blue-600 text-white font-medium flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:-translate-y-1">
            <Download size={20} /> Download Full CV
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Left Column - Edu & Exp */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="text-primary" size={28} />
                <h4 className="text-2xl font-bold font-heading text-white">Education</h4>
              </div>
              <div className="space-y-8 border-l-2 border-surface pl-8 relative">
                {education.map((item, index) => (
                  <div key={index} className="relative group">
                    <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-surface border-4 border-background group-hover:border-primary transition-colors" />
                    <div className="glass p-6 rounded-xl border border-border group-hover:border-primary/50 transition-colors">
                      <span className="text-primary-light text-sm font-bold mb-1 block">{item.year}</span>
                      <h5 className="text-xl font-bold text-white mb-1">{item.degree}</h5>
                      <p className="text-text-muted text-sm mb-3">{item.institution}</p>
                      <p className="text-text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="text-secondary" size={28} />
                <h4 className="text-2xl font-bold font-heading text-white">Experience</h4>
              </div>
              <div className="space-y-8 border-l-2 border-surface pl-8 relative">
                {experience.map((item, index) => (
                  <div key={index} className="relative group">
                    <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-surface border-4 border-background group-hover:border-secondary transition-colors" />
                    <div className="glass p-6 rounded-xl border border-border group-hover:border-secondary/50 transition-colors">
                      <span className="text-secondary text-sm font-bold mb-1 block">{item.year}</span>
                      <h5 className="text-xl font-bold text-white mb-1">{item.role}</h5>
                      <p className="text-text-muted text-sm mb-3">{item.company}</p>
                      <p className="text-text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>

          {/* Right Column - Skills */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Code className="text-green-400" size={28} />
              <h4 className="text-2xl font-bold font-heading text-white">Technical Skills</h4>
            </div>
            
            <div className="glass-card p-8 space-y-8">
              {skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-white">{skill.name}</span>
                    <span className="text-text-muted">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-surface rounded-full h-2.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2.5 rounded-full" 
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Achievements */}
            <div className="mt-12 space-y-4">
              <h4 className="text-xl font-bold font-heading text-white mb-6">Achievements</h4>
              <div className="glass p-4 rounded-xl flex items-start gap-4">
                <Award className="text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-bold text-white">Hackathon Finalist</h5>
                  <p className="text-sm text-text-muted">XYZ National Hackathon 2023</p>
                </div>
              </div>
              <div className="glass p-4 rounded-xl flex items-start gap-4">
                <Award className="text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <h5 className="font-bold text-white">Best UI Design</h5>
                  <p className="text-sm text-text-muted">University Project Showcase</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Resume;
