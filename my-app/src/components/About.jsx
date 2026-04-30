import { Code, Server, Layout, Database, Terminal, Cpu } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Frontend', icon: <Layout className="text-primary" />, desc: 'React, Tailwind CSS, UI/UX' },
    { name: 'Backend', icon: <Server className="text-secondary" />, desc: 'Node.js, Express, REST APIs' },
    { name: 'Database', icon: <Database className="text-blue-400" />, desc: 'MongoDB, SQL, Prisma' },
    { name: 'Tools', icon: <Terminal className="text-green-400" />, desc: 'Git, Docker, Linux' },
  ];

  return (
    <section id="about" className="section-padding relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-primary-light font-medium uppercase tracking-wider text-sm">Introduction</h2>
          <h3 className="text-3xl md:text-5xl font-bold font-heading">About Me</h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 text-text-muted leading-relaxed text-lg">
            <p>
              I am a dedicated <strong className="text-white">Undergraduate in Software Engineering</strong> with a strong 
              foundation in modern web technologies and a passion for solving complex problems through elegant code.
            </p>
            <p>
              My journey in tech is driven by curiosity and the desire to build applications that are not only functional 
              but also provide exceptional user experiences. I thrive in environments that challenge me to learn new tools 
              and methodologies.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="glass-card p-6 border-t-2 border-t-primary">
                <h4 className="text-4xl font-bold font-heading text-white mb-2">15+</h4>
                <p className="text-sm">Projects Completed</p>
              </div>
              <div className="glass-card p-6 border-t-2 border-t-secondary">
                <h4 className="text-4xl font-bold font-heading text-white mb-2">10+</h4>
                <p className="text-sm">Technologies Mastered</p>
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="glass-card p-6 hover:-translate-y-2 transition-transform duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-2 font-heading">{skill.name}</h4>
                <p className="text-text-muted text-sm">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
