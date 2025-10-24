import { Database } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Database className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-900">ClientTrack</span>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">
              Home
            </a>
            <a href="#fitur" className="text-gray-700 hover:text-blue-600 transition-colors">
              Fitur
            </a>
            <a href="#harga" className="text-gray-700 hover:text-blue-600 transition-colors">
              Harga
            </a>
            <a href="#tentang" className="text-gray-700 hover:text-blue-600 transition-colors">
              Tentang Kami
            </a>
            <a href="#kontak" className="text-gray-700 hover:text-blue-600 transition-colors">
              Kontak
            </a>
          </div>

          {/* CTA Button */}
          <div className="flex items-center gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6">
              Coba Sekarang
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
