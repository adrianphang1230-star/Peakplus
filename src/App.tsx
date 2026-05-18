import { motion } from 'motion/react';
import { Search, ShoppingCart, Star, Facebook, Instagram, Twitter, Menu, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const products = [
    {
      id: 1,
      name: 'Wireless Earbuds',
      price: '$49',
      image:
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop',
      description: 'High-quality sound with long battery life.'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: '$89',
      image:
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
      description: 'Track your fitness and daily activities easily.'
    },
    {
      id: 3,
      name: 'Gaming Mouse',
      price: '$35',
      image:
        'https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop',
      description: 'Responsive and ergonomic design for gamers.'
    },
    {
      id: 4,
      name: 'Mechanical Keyboard',
      price: '$69',
      image:
        'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop',
      description: 'Smooth typing experience with RGB lighting.'
    }
  ];

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-700">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
          >
            Adrian Store
          </motion.h1>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            {['Home', 'Products', 'About', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-gray-600 hover:text-blue-600 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={addToCart}
              className="bg-black text-white px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-gray-800 transition shadow-lg shadow-black/5"
            >
              <ShoppingCart size={18} />
              <span className="font-semibold text-sm">Cart ({cartCount})</span>
            </motion.button>
            
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-gray-100 px-6 py-8"
          >
            <nav className="flex flex-col gap-6 font-medium">
              {['Home', 'Products', 'About', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg text-gray-800"
                >
                  {item}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-16 items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Welcome to My Online Store</p>
          <h2 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-8 tracking-tight">
            Discover <span className="text-blue-600">Trending</span> Tech Essentials
          </h2>
          <p className="text-gray-600 text-xl leading-relaxed mb-10 max-w-lg">
            Curated modern gadgets and accessories designed for the digital lifestyle. Quality meets performance.
          </p>
          <div className="flex flex-wrap gap-5">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#products"
              className="bg-black text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-gray-800 transition text-lg shadow-xl shadow-black/10"
            >
              Shop Now <ArrowRight size={20} />
            </motion.a>
            <a
              href="#about"
              className="bg-white border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition text-lg"
            >
              Learn More
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-6 text-sm font-medium text-gray-500">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                </div>
              ))}
            </div>
            <p>Joined by <span className="text-black font-bold">2,000+</span> happy customers</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-blue-100 rounded-[3rem] -z-10 rotate-3"></div>
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop"
            alt="Store Banner"
            className="rounded-[2.5rem] shadow-2xl w-full h-[550px] object-cover"
          />
          <div className="absolute bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl hidden lg:block">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                <CheckCircle2 size={24} />
              </div>
              <p className="font-bold">Verified Quality</p>
            </div>
            <p className="text-sm text-gray-500 max-w-[200px]">Every product is tested for performance and durability.</p>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Products', value: '500+' },
            { label: 'Happy Users', value: '2k+' },
            { label: 'Countries', value: '45+' },
            { label: 'Reviews', value: '1.2k' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-black mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <div>
              <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Featured Collection</p>
              <h3 className="text-4xl lg:text-5xl font-black tracking-tight">Popular Products</h3>
            </div>

            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                className="bg-white border border-gray-200 rounded-2xl pl-12 pr-4 py-4 w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500"
              >
                <div className="relative h-72 overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <button className="p-3 bg-white/90 backdrop-blur rounded-full text-gray-900 hover:text-blue-600 shadow-md">
                      <Star size={18} />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-xl font-bold group-hover:text-blue-600 transition-colors">{product.name}</h4>
                    <span className="font-black text-xl text-blue-600">{product.price}</span>
                  </div>

                  <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">{product.description}</p>

                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={addToCart}
                    className="w-full bg-gray-100 text-black py-4 rounded-xl font-bold group-hover:bg-black group-hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center overflow-hidden"
      >
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
           className="relative"
        >
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full blur-3xl -z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop"
            alt="About Store"
            className="rounded-[3rem] shadow-2xl h-[500px] object-cover w-full border-8 border-white"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">About Adrian Store</p>
          <h3 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">Beyond Just Shopping. It's an Experience.</h3>

          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
            <p>
              We focus on trendy and high-quality tech products suitable for students,
              gamers, and everyday users who value aesthetics and performance.
            </p>

            <div className="flex gap-4 items-start">
              <div className="mt-1 bg-blue-100 text-blue-600 p-1.5 rounded-lg">
                <CheckCircle2 size={20} />
              </div>
              <p>Our goal is to provide affordable pricing, reliable customer support, and fast delivery to your doorstep.</p>
            </div>

            <div className="flex gap-4 items-start">
               <div className="mt-1 bg-blue-100 text-blue-600 p-1.5 rounded-lg">
                <CheckCircle2 size={20} />
              </div>
              <p>Whether you are buying for personal use or gifting, we ensure a smooth and premium online shopping experience.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-900 text-white py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative">
          <div className="absolute top-0 left-0 text-blue-500 opacity-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <Star size={300} fill="currentColor" stroke="none" />
          </div>
          
          <div className="text-center mb-16 relative z-10">
            <p className="text-blue-400 font-bold uppercase tracking-[0.2em] text-sm mb-4">Customer Stories</p>
            <h3 className="text-4xl lg:text-5xl font-black mb-4">What Our Community Says</h3>
            <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {[
              {
                name: 'Jason M.',
                title: 'Tech Enthusiast',
                review: 'The quality of the wireless earbuds I ordered is honestly unexpected for the price. Fast shipping too!'
              },
              {
                name: 'Sophia L.',
                title: 'Graphic Designer',
                review: 'Minimalist website, great interface, and even better products. The smart watch works perfectly with all my devices.'
              },
              {
                name: 'Daniel K.',
                title: 'Fullstack Dev',
                review: 'Customer support answered my queries within minutes. Really appreciate the transparency and service quality.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/10 transition duration-500 group"
              >
                <div className="flex gap-1 mb-6 text-blue-500">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 mb-8 text-lg italic leading-relaxed group-hover:text-white transition-colors">“{item.review}”</p>
                <div>
                  <h4 className="font-bold text-xl">{item.name}</h4>
                  <p className="text-blue-400 text-sm font-medium">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-24">
        <div className="bg-white shadow-2xl rounded-[3rem] p-8 md:p-16 border border-gray-100 flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Get In Touch</p>
            <h3 className="text-4xl lg:text-5xl font-black mt-2 mb-6 tracking-tight">Let's talk tech.</h3>
            <p className="text-gray-500 leading-relaxed mb-8">
              Have questions about a product or your order? Our team is available 24/7 to assist you.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-700">
                <div className="p-2 bg-gray-100 rounded-lg"><ArrowRight size={18} /></div>
                <span>support@adrianstore.com</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="p-2 bg-gray-100 rounded-lg"><ArrowRight size={18} /></div>
                <span>+1 (555) 000-TECH</span>
              </div>
            </div>
          </div>

          <form className="flex-1 grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Your Message</label>
              <textarea
                rows={4}
                placeholder="How can we help you today?"
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all font-medium resize-none"
              />
            </div>

            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="bg-black text-white py-5 rounded-2xl font-bold hover:bg-gray-800 transition shadow-xl shadow-black/20 text-lg"
            >
              Send Message
            </motion.button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <h4 className="text-2xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent inline-block">Adrian Store</h4>
              <p className="text-gray-500 max-w-sm leading-relaxed">
                Elevating your digital experience with premium accessories and gadgets. We source the best so you can perform your best.
              </p>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 text-gray-900 uppercase tracking-widest text-xs">Quick Links</h5>
              <ul className="space-y-4 text-gray-500 font-medium">
                <li><a href="#home" className="hover:text-blue-600 transition">Home</a></li>
                <li><a href="#products" className="hover:text-blue-600 transition">Products</a></li>
                <li><a href="#about" className="hover:text-blue-600 transition">About</a></li>
                <li><a href="#contact" className="hover:text-blue-600 transition">Contact</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-6 text-gray-900 uppercase tracking-widest text-xs">Connect</h5>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-blue-600 hover:text-white transition transform hover:-translate-y-1">
                  <Instagram size={20} />
                </a>
                <a href="#" className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-blue-600 hover:text-white transition transform hover:-translate-y-1">
                  <Facebook size={20} />
                </a>
                <a href="#" className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-blue-600 hover:text-white transition transform hover:-translate-y-1">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-gray-400">
              © 2026 Adrian Store. All rights reserved. Made with ❤️ for tech lovers.
            </p>

            <div className="flex gap-8 text-sm font-bold text-gray-500 uppercase tracking-widest">
              <a href="#" className="hover:text-black transition">Privacy</a>
              <a href="#" className="hover:text-black transition">Terms</a>
              <a href="#" className="hover:text-black transition">FAQ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
