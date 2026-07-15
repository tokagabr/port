import { Mail, Linkedin, Github, Download, ExternalLink, ChevronDown, Database, BarChart3, Code, Briefcase, Calendar, MapPin } from 'lucide-react';
import profileImage from './assets/images/profile.png';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-teal-400">Your Name</h1>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="hover:text-teal-400 transition-colors">About</a>
              <a href="#skills" className="hover:text-teal-400 transition-colors">Skills</a>
              <a href="#projects" className="hover:text-teal-400 transition-colors">Projects</a>
              <a href="#experience" className="hover:text-teal-400 transition-colors">Experience</a>
              <a href="#contact" className="hover:text-teal-400 transition-colors">Contact</a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-teal-500 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-teal-400 shadow-2xl shadow-teal-500/50 animate-fade-in">
              <img src={profileImage} alt="Your Name" className="w-full h-full object-cover" />
            </div>

            <div className="text-center md:text-left max-w-2xl animate-slide-up">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
                Your Name
              </h1>
              <h2 className="text-2xl md:text-3xl text-gray-300 mb-6 font-light">
                Data Analyst | Business Intelligence
              </h2>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                Transforming complex data into actionable insights that drive business decisions and support data-driven strategies.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a href="#contact" className="px-8 py-3 bg-teal-500 hover:bg-teal-600 rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-teal-500/25">
                  Get In Touch
                </a>
                <a href="#projects" className="px-8 py-3 border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-gray-900 rounded-lg font-semibold transition-all transform hover:scale-105">
                  View Projects
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-teal-400">About Me</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-900 rounded-xl p-8 border border-gray-700">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                I'm a passionate Data Analyst with expertise in transforming raw data into meaningful insights that drive business growth. With a strong background in statistical analysis, data visualization, and business intelligence, I help organizations make data-driven decisions.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My approach combines technical proficiency with business acumen to deliver solutions that not only answer complex questions but also provide actionable recommendations for strategic planning and operational improvements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-teal-400">Skills & Expertise</h2>

          <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-teal-400 transition-all hover:shadow-lg hover:shadow-teal-500/20 lg:w-1/2">
              <h3 className="text-2xl font-bold mb-6 text-teal-400">Data Analysis</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-teal-400 mt-1">▸</span>
                  <span className="text-gray-300">Statistical Analysis</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-400 mt-1">▸</span>
                  <span className="text-gray-300">Data Visualization</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-400 mt-1">▸</span>
                  <span className="text-gray-300">Predictive Modeling</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-400 mt-1">▸</span>
                  <span className="text-gray-300">Business Intelligence</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-400 mt-1">▸</span>
                  <span className="text-gray-300">Data Cleaning & Processing</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-400 mt-1">▸</span>
                  <span className="text-gray-300">Report Generation</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 hover:border-teal-400 transition-all hover:shadow-lg hover:shadow-teal-500/20 lg:w-1/2">
              <h3 className="text-2xl font-bold mb-6 text-teal-400">Technical Tools</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors">
                  <BarChart3 className="w-10 h-10 text-blue-400 mb-3" />
                  <span className="text-sm text-gray-300 text-center font-medium">Power BI</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors">
                  <Database className="w-10 h-10 text-orange-400 mb-3" />
                  <span className="text-sm text-gray-300 text-center font-medium">SQL</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors">
                  <BarChart3 className="w-10 h-10 text-green-400 mb-3" />
                  <span className="text-sm text-gray-300 text-center font-medium">Excel</span>
                </div>
                <div className="flex flex-col items-center p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors">
                  <Code className="w-10 h-10 text-yellow-400 mb-3" />
                  <span className="text-sm text-gray-300 text-center font-medium">Python</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-teal-400">Featured Projects</h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700 hover:border-teal-400 transition-all hover:shadow-xl hover:shadow-teal-500/20 transform hover:-translate-y-2">
              <div className="h-64 relative overflow-hidden">
                <img 
                  src="https://via.placeholder.com/600x400/1e293b/14b8a6?text=Sales+Dashboard" 
                  alt="Sales Dashboard" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-teal-400">Sales Dashboard</h3>
                <p className="text-gray-300 mb-4">
                  Interactive Power BI dashboard for sales analytics with real-time data visualization and KPI tracking.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    2024
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    Power BI
                  </span>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a href="#" className="flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors">
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700 hover:border-teal-400 transition-all hover:shadow-xl hover:shadow-teal-500/20 transform hover:-translate-y-2">
              <div className="h-64 relative overflow-hidden">
                <img 
                  src="https://via.placeholder.com/600x400/1e293b/14b8a6?text=Customer+Analytics" 
                  alt="Customer Analytics" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-teal-400">Customer Analytics</h3>
                <p className="text-gray-300 mb-4">
                  Python-based customer segmentation and behavior analysis using machine learning algorithms.
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    2024
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    Python
                  </span>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a href="#" className="flex items-center gap-2 text-teal-400 hover:text-teal-300 transition-colors">
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-teal-400">Get In Touch</h2>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700">
              <p className="text-center text-gray-300 mb-8">
                I'm always interested in hearing about new projects and opportunities.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:your.email@example.com" className="flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-600 rounded-lg font-semibold transition-all transform hover:scale-105">
                  <Mail className="w-5 h-5" />
                  Email Me
                </a>
                <a href="https://linkedin.com/in/yourprofile" className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-gray-900 rounded-lg font-semibold transition-all transform hover:scale-105">
                  <Linkedin className="w-5 h-5" />
                  LinkedIn
                </a>
                <a href="https://github.com/yourprofile" className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-gray-900 rounded-lg font-semibold transition-all transform hover:scale-105">
                  <Github className="w-5 h-5" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-800/50 border-t border-gray-700">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2024 Your Name. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
