import { Facebook, Globe, Mail, MapPinHouse, Users } from "lucide-react";
import { Link } from "react-router-dom";


export default function Footer(){
    return(
        <footer className="bg-gray-900 text-white pt-13 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-6">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <Globe className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold tracking-tighter">HUMANITY</span>
              </div>
              <p className="text-gray-400 max-w-md mb-8">
                We are a global non-profit organization dedicated to empowering communities and providing support to those who need it most. Join us in our mission to create a better world.
              </p>
              <div className="flex gap-4">
                {/* Social icons would go here */}
              </div>
            </div>
            
            <div>
              <h5 className="text-lg font-bold mb-6">Quick Links</h5>
              <ul className="space-y-4 text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Our Causes</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Volunteer</Link></li>
                <li><Link to="/articles" className="hover:text-white transition-colors">News & Stories</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="text-lg font-bold mb-6">Contact</h5>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3"><Mail className="w-5 h-5" /> moralparenting@gmail.com </li>
                <li className="flex items-center gap-3"><MapPinHouse className="w-10 h-10" />8/2 Indira Road, West Raja Bazar, Farmgate, Dhaka 1215</li>
                <li className="flex items-center gap-3"><Globe className="w-5 h-5" /> www.moralparenting.org </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Humanity Foundation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    )
}