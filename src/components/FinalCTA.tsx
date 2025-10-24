import { motion } from "motion/react";
import { Button } from "./ui/button";
import { ArrowRight, Check } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-white mb-4">
            Mulai Kelola Data Pelanggan Anda Hari Ini
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan perusahaan yang telah meningkatkan produktivitas 
            mereka dengan ClientTrack. Coba gratis selama 14 hari, tanpa perlu kartu kredit.
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-white">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <span>Gratis 14 Hari</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <span>Tanpa Kartu Kredit</span>
            </div>
            <div className="flex items-center gap-2 text-white">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <span>Setup dalam 5 Menit</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 group">
            Coba Gratis Sekarang
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <p className="text-blue-100 mt-6">
            Sudah punya akun? <a href="#" className="text-white underline hover:no-underline">Masuk di sini</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
