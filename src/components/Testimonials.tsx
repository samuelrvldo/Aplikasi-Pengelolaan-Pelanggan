import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rina Wijaya",
    role: "Marketing Manager",
    company: "TechStart Indonesia",
    content: "ClientTrack sangat membantu tim kami dalam mengelola ribuan data pelanggan. Interface-nya intuitif dan mudah dipelajari bahkan untuk yang tidak tech-savvy.",
    avatar: "RW",
    rating: 5
  },
  {
    name: "Budi Santoso",
    role: "CEO",
    company: "Digital Solutions",
    content: "Kami sudah mencoba berbagai tools, tapi ClientTrack memberikan value terbaik. Fitur pencarian dan filter-nya sangat powerful dan menghemat banyak waktu.",
    avatar: "BS",
    rating: 5
  },
  {
    name: "Siti Nurhaliza",
    role: "Customer Success Lead",
    company: "GrowthCo",
    content: "Keamanan data yang terjamin dan performa yang cepat membuat kami percaya untuk menyimpan semua data pelanggan di ClientTrack. Highly recommended!",
    avatar: "SN",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-gray-900 mb-4">Dipercaya oleh Ribuan Perusahaan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dengarkan pengalaman mereka yang sudah menggunakan ClientTrack
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow duration-300 border border-gray-200">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-500">
                      {testimonial.role} - {testimonial.company}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
