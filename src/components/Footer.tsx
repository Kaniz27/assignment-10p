import React from 'react';
import { Leaf, Github, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
                Verdant
              </span>
            </Link>
            <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
              Your digital assistant for plant care. Track watering, health, and growth of your indoor and outdoor jungle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-400 hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-stone-400 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-stone-400 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-stone-900 dark:text-stone-50 font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/all-plants" className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">All Plants</Link>
              </li>
              <li>
                <Link to="/add-plant" className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">Add New Plant</Link>
              </li>
              <li>
                <Link to="/my-plants" className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">My Collection</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-stone-900 dark:text-stone-50 font-bold mb-6">Resources</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">Plant Care Tips</a>
              </li>
              <li>
                <a href="#" className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">Beginner's Guide</a>
              </li>
              <li>
                <a href="#" className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">Health Troubleshooting</a>
              </li>
              <li>
                <a href="#" className="text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">Community Forum</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-stone-900 dark:text-stone-50 font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-stone-600 dark:text-stone-400">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Green Lane, Botanical City, BC 45678</span>
              </li>
              <li className="flex items-center space-x-3 text-stone-600 dark:text-stone-400">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-stone-600 dark:text-stone-400">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@verdant.app</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-200 dark:border-stone-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-stone-500 text-sm">
            © {new Date().getFullYear()} Verdant. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-stone-500">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
