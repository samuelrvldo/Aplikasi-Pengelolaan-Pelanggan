import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Preview() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-gray-900 mb-4">Antarmuka yang Intuitif</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dirancang dengan fokus pada kemudahan penggunaan tanpa mengorbankan fitur powerful
          </p>
        </motion.div>

        {/* Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Main Preview Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
            {/* Browser Header */}
            <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white rounded px-3 py-1 text-gray-500 border border-gray-200">
                  app.clienttrack.com/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard Preview Image */}
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1744782211816-c5224434614f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGNoYXJ0fGVufDF8fHx8MTc2MTI0MjM2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Dashboard Preview"
                className="w-full h-auto"
              />
              
              {/* Overlay with mock data table */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
            </div>
          </div>

          {/* Floating Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute -left-6 top-1/4 bg-white rounded-xl shadow-xl p-5 hidden lg:block"
          >
            <div className="text-gray-500 mb-2">Total Pelanggan</div>
            <div className="text-gray-900">2,847</div>
            <div className="text-green-600 mt-2">↑ 12.5%</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -right-6 top-1/3 bg-white rounded-xl shadow-xl p-5 hidden lg:block"
          >
            <div className="text-gray-500 mb-2">Pertumbuhan</div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <span className="text-blue-600">📈</span>
              </div>
              <div className="text-gray-900">+28%</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
