import isaLogo from '../../assets/isalogo.png';
import { openConsentSettings } from '@/components/ConsentBanner';
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <img src={isaLogo} alt="Innovators Serendipity Academy Logo" className="h-10 w-auto" />
            <br/>
            <p className="text-gray-400 mb-4">
              Inspiring Each Other for a Brighter Future
            </p>
            <div className="flex space-x-4">
              <a aria-label="Facebook" href="https://www.facebook.com/profile.php?id=100084463926174" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                </svg>
              </a>
              <a aria-label="Instagram" href="https://www.instagram.com/innovatorsserendipityacademy/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/company/65460002/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Academy</h4>
            <ul className="space-y-2">
              <li><a href="/?scroll=why-now" className="text-gray-400 hover:text-white transition-colors">Why Now</a></li>
              <li><a href="/?scroll=what-you-gain" className="text-gray-400 hover:text-white transition-colors">Benefits</a></li>
              <li><a href="/?scroll=growth-path" className="text-gray-400 hover:text-white transition-colors">Growth Path</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Programs</h4>
            <ul className="space-y-2">
              <li><a href="/ai-course" className="text-blue hover:text-blue-700 transition-colors">🚀 Featured Course: Be Inspired by AI</a></li>
              <li><a href="/resilience-for-the-future" className="text-emerald-400 hover:text-emerald-300 transition-colors">Resilience for the Future</a></li>
              <li><a href="/mastermind" className="text-gray-400 hover:text-white transition-colors">Mastermind Groups</a></li>
              <li><a href="/?scroll=learning-modules" className="text-gray-400 hover:text-white transition-colors">Learning Modules</a></li>
              <li><a href="/?scroll=events" className="text-gray-400 hover:text-white transition-colors">Events</a></li>
              <li><a href="/?scroll=coaching" className="text-gray-400 hover:text-white transition-colors">Coaching</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">office@innovators-serendipity.com</li>
              <li className="text-gray-400">+41799490558</li>
              <li className="text-gray-400">Industriestrasse 57<br />Wallisellen, ZH 8304, CH</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Innovators Serendipity Academy. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-4 md:mt-0">
            <a href="/datenschutz" className="text-gray-400 hover:text-white transition-colors text-sm">Datenschutz</a>
            <a href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
            <button type="button" onClick={openConsentSettings} className="text-gray-400 hover:text-white transition-colors text-sm">Cookie settings</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
