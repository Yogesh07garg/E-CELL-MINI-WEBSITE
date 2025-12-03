import { useState } from 'react';
import { Menu, X, Rocket, Users, Calendar, Mail, Lightbulb, TrendingUp, Award } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  const coreMembers = [
    {
      name: 'Priya Sharma',
      role: 'President',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Leading the entrepreneurship revolution on campus'
    },
    {
      name: 'Arjun Patel',
      role: 'Vice President',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Driving innovation and startup culture'
    },
    {
      name: 'Neha Reddy',
      role: 'Technical Head',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Building tech solutions for entrepreneurs'
    },
    {
      name: 'Rohit Kumar',
      role: 'Marketing Head',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Crafting compelling narratives for startups'
    }
  ];

  const events = [
    {
      title: 'StartUp Summit 2024',
      date: 'March 15-16, 2024',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Two-day summit featuring top entrepreneurs, investors, and industry leaders sharing insights on building successful startups.',
      attendees: '500+'
    },
    {
      title: 'Pitch Perfect Workshop',
      date: 'April 5, 2024',
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Learn the art of pitching your startup idea to investors. Hands-on workshop with mock pitch sessions and expert feedback.',
      attendees: '150+'
    },
    {
      title: 'Innovation Hackathon',
      date: 'May 20-21, 2024',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: '48-hour hackathon to solve real-world problems. Win prizes, mentorship opportunities, and funding for your ideas.',
      attendees: '300+'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Rocket className="h-8 w-8 text-emerald-600" />
              <span className="text-2xl font-bold text-gray-900">E-Cell</span>
            </div>

            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="nav-link">Home</button>
              <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
              <button onClick={() => scrollToSection('members')} className="nav-link">Team</button>
              <button onClick={() => scrollToSection('events')} className="nav-link">Events</button>
              <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t mobile-menu">
            <div className="px-4 py-3 space-y-3">
              <button onClick={() => scrollToSection('home')} className="mobile-nav-link">Home</button>
              <button onClick={() => scrollToSection('about')} className="mobile-nav-link">About</button>
              <button onClick={() => scrollToSection('members')} className="mobile-nav-link">Team</button>
              <button onClick={() => scrollToSection('events')} className="mobile-nav-link">Events</button>
              <button onClick={() => scrollToSection('contact')} className="mobile-nav-link">Contact</button>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Empowering <span className="text-emerald-600">Future</span> Entrepreneurs
              </h1>
              <p className="text-xl text-gray-600">
                Join the most dynamic entrepreneurship community on campus. Learn, network, and launch your startup dreams into reality.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => scrollToSection('events')} className="btn-primary">
                  Explore Events
                </button>
                <button onClick={() => scrollToSection('contact')} className="btn-secondary">
                  Get In Touch
                </button>
              </div>
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-emerald-600">500+</div>
                  <div className="text-gray-600">Members</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600">50+</div>
                  <div className="text-gray-600">Events</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-emerald-600">20+</div>
                  <div className="text-gray-600">Startups</div>
                </div>
              </div>
            </div>
            <div className="relative animate-float">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Entrepreneurship"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">About E-Cell</h2>
            <p className="section-subtitle">Fostering Innovation and Entrepreneurial Spirit</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="feature-card">
              <div className="feature-icon bg-emerald-100">
                <Lightbulb className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation Hub</h3>
              <p className="text-gray-600">
                Transform your ideas into viable business ventures with our mentorship and resources.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon bg-teal-100">
                <TrendingUp className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Growth Focused</h3>
              <p className="text-gray-600">
                Access workshops, networking events, and funding opportunities to scale your startup.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon bg-cyan-100">
                <Award className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Recognition</h3>
              <p className="text-gray-600">
                Showcase your innovations at competitions and gain recognition from industry leaders.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
                <p className="text-emerald-50 text-lg leading-relaxed">
                  To cultivate an entrepreneurial ecosystem that empowers students to think creatively,
                  take calculated risks, and build sustainable ventures that create positive impact.
                  We provide the platform, mentorship, and community support needed to turn ambitious
                  ideas into successful businesses.
                </p>
              </div>
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Mentorship Programs</h4>
                  <p className="text-emerald-50 text-sm">Connect with successful entrepreneurs and industry experts</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Funding Support</h4>
                  <p className="text-emerald-50 text-sm">Access to seed funding and investor connections</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Collaborative Space</h4>
                  <p className="text-emerald-50 text-sm">Work alongside like-minded innovators and builders</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="members" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Core Team</h2>
            <p className="section-subtitle">Meet the leaders driving our vision forward</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreMembers.map((member, index) => (
              <div key={index} className="member-card">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-emerald-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="events" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Upcoming Events</h2>
            <p className="section-subtitle">Don't miss out on these exciting opportunities</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div key={index} className="event-card">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {event.attendees}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                  <Calendar className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{event.title}</h3>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <button className="text-emerald-600 font-medium hover:text-emerald-700 transition-colors">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">Have questions? We'd love to hear from you</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="form-input"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="form-input"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows={5}
                  className="form-input"
                  placeholder="Tell us about your idea or question..."
                />
              </div>

              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <Mail className="h-5 w-5" />
                Send Message
              </button>

              {formSubmitted && (
                <div className="success-message">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Rocket className="h-8 w-8 text-emerald-500" />
                <span className="text-2xl font-bold">E-Cell</span>
              </div>
              <p className="text-gray-400">
                Empowering the next generation of entrepreneurs and innovators.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('home')} className="footer-link">Home</button>
                <button onClick={() => scrollToSection('about')} className="footer-link">About</button>
                <button onClick={() => scrollToSection('members')} className="footer-link">Team</button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('events')} className="footer-link">Events</button>
                <button onClick={() => scrollToSection('contact')} className="footer-link">Contact</button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-400">
                <p>Email: info@ecell.edu</p>
                <p>Phone: +91 1234567890</p>
                <p>Location: Campus, University</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 E-Cell. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
