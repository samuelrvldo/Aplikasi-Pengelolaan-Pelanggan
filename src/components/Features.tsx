import { motion } from "motion/react";
import { BarChart3, Search, Users, Shield, Zap, Globe } from "lucide-react";
import { Card } from "./ui/card";

const features = [
  {
    icon: BarChart3,
    title: "Tampilan Data yang Jelas & Rapi",
    description: "Visualisasi data pelanggan dengan dashboard yang intuitif dan mudah dipahami",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Search,
    title: "Pencarian dan Filter Cepat",
    description: "Temukan data pelanggan dalam hitungan detik dengan sistem pencarian canggih",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Users,
    title: "Manajemen Pelanggan Terpusat",
    description: "Kelola semua informasi pelanggan di satu tempat yang terorganisir",
    color: "from-green-500 to-green-600"
  },
  {
    icon: Shield,
    title: "Keamanan Data Terjamin",
    description: "Enkripsi tingkat enterprise untuk melindungi data pelanggan Anda",
    color: "from-red-500 to-red-600"
  },
  {
    icon: Zap,
    title: "Performa Super Cepat",
    description: "Akses data tanpa delay dengan infrastruktur cloud yang optimal",
    color: "from-yellow-500 to-orange-600"
  },
  {
    icon: Globe,
    title: "Akses dari Mana Saja",
    description: "Berbasis web, akses data pelanggan dari perangkat apa pun, kapan pun",
    color: "from-indigo-500 to-indigo-600"
  }
];

export function Features() {
  return (
    <section id="fitur" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-gray-900 mb-4">Fitur Unggulan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dilengkapi dengan berbagai fitur canggih untuk memudahkan pengelolaan data pelanggan Anda
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow duration-300 border border-gray-200 group">
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
