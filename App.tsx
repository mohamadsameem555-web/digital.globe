
import React from 'react';
import Navbar from './components/Navbar';
import AIConsultant from './components/AIConsultant';
import { PRINTING_SERVICES, TESTIMONIALS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
              Bring Your Ideas to <span className="gradient-text">Life</span> in Every Dimension.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              DigitalGlobe is your premium partner for professional printing. From high-speed digital stickers to large-scale offset calendars, we deliver perfection.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#services" className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200">
                Explore Services
              </a>
              <a href="#ai-consultant" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all shadow-sm">
                AI Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-blue-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] bg-purple-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-pulse" style={{animationDelay: '1s'}}></div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Capabilities</h2>
            <p className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900 sm:text-4xl">
              Professional Printing Solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRINTING_SERVICES.map((service) => (
              <div key={service.id} className="group relative bg-slate-50 rounded-3xl p-1 overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className="bg-white rounded-[22px] p-6 h-full flex flex-col">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${service.color}-50 text-${service.color}-600`}>
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={service.icon} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.category}</h3>
                  <p className="text-slate-600 text-sm mb-6 flex-grow">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <div className={`w-1.5 h-1.5 rounded-full bg-${service.color}-500`}></div>
                        {item}
                      </div>
                    ))}
                  </div>

                  <img 
                    src={service.imageUrl} 
                    alt={service.category} 
                    className="w-full h-40 object-cover rounded-xl mt-auto transition-transform group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Consultant - Embedded Component */}
      <AIConsultant />

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">What our clients say about DigitalGlobe</h2>
              <p className="text-lg text-slate-600 mb-8">We take pride in our work and the long-lasting relationships we build with our clients through exceptional quality and reliability.</p>
              <div className="flex gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">500+</p>
                  <p className="text-slate-500 text-sm">Happy Clients</p>
                </div>
                <div className="w-px h-12 bg-slate-200"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">10k+</p>
                  <p className="text-slate-500 text-sm">Prints Delivered</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <p className="text-slate-600 italic mb-6">"{t.content}"</p>
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h4 className="font-bold text-slate-900">{t.name}</h4>
                      <p className="text-slate-500 text-sm">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-[3rem] p-8 md:p-16 text-white text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to start your project?</h2>
              <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">Get in touch with us today for a personalized quote and expert consultation on your printing needs.</p>
              <form className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-grow px-6 py-4 rounded-2xl text-slate-900 focus:outline-none"
                />
                <button type="submit" className="px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all">
                  Request Quote
                </button>
              </form>
              <div className="mt-12 flex justify-center gap-8 text-sm text-blue-100">
                <span className="flex items-center gap-2"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg> +1 (555) 123-4567</span>
                <span className="flex items-center gap-2"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> New York, NY</span>
              </div>
            </div>
            {/* Background design */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mb-48"></div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center">
              <span className="text-2xl font-extrabold tracking-tight text-white">
                DIGITAL<span className="text-blue-500">GLOBE</span>
              </span>
            </div>
            <div className="flex gap-8 text-sm">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Support</a>
            </div>
            <div className="flex gap-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 hover:text-white transition-all">
                   <span className="sr-only">{social}</span>
                   <div className="w-5 h-5 bg-slate-400 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} DigitalGlobe Printing Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
