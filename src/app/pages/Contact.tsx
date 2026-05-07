import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-b from-primary to-primary/90 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl mb-4">تواصل معنا</h1>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              نحن هنا لمساعدتك في كل ما يتعلق بالعقارات. لا تتردد في التواصل معنا
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-premium-hover p-8 text-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4"
            >
              <Phone className="w-8 h-8 text-primary" />
            </motion.div>
            <h3 className="mb-2">اتصل بنا</h3>
            <p className="text-muted-foreground mb-4 text-sm">متاح من الأحد إلى الخميس</p>
            <a href="tel:920012345" className="text-primary hover:text-primary/80 transition-colors">
              920012345
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-premium-hover p-8 text-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4"
            >
              <Mail className="w-8 h-8 text-accent" />
            </motion.div>
            <h3 className="mb-2">راسلنا</h3>
            <p className="text-muted-foreground mb-4 text-sm">سنرد عليك خلال 24 ساعة</p>
            <a href="mailto:info@dar-alaqar.com" className="text-primary hover:text-primary/80 transition-colors">
              info@dar-alaqar.com
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-premium-hover p-8 text-center"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 bg-[#25D366]/10 rounded-2xl flex items-center justify-center mx-auto mb-4"
            >
              <MessageCircle className="w-8 h-8 text-[#25D366]" />
            </motion.div>
            <h3 className="mb-2">واتساب</h3>
            <p className="text-muted-foreground mb-4 text-sm">تواصل معنا مباشرة</p>
            <a href="https://wa.me/966500000000" className="text-primary hover:text-primary/80 transition-colors">
              0500000000
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <h2 className="mb-6">أرسل لنا رسالة</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block mb-2 text-sm">الاسم الكامل</label>
                  <input
                    type="text"
                    placeholder="أدخل اسمك"
                    className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm">البريد الإلكتروني</label>
                  <input
                    type="email"
                    placeholder="example@email.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm">رقم الجوال</label>
                <input
                  type="tel"
                  placeholder="05xxxxxxxx"
                  className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">الموضوع</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option>استفسار عام</option>
                  <option>الدعم الفني</option>
                  <option>إضافة عقار</option>
                  <option>شكوى</option>
                  <option>اقتراح</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm">الرسالة</label>
                <textarea
                  rows={5}
                  placeholder="اكتب رسالتك هنا..."
                  className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  required
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground py-4 rounded-xl transition-all shadow-lg"
              >
                إرسال الرسالة
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="mb-6">معلومات إضافية</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-1 text-sm">العنوان</h4>
                    <p className="text-muted-foreground text-sm">
                      الرياض، حي العليا، طريق الملك فهد
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="mb-1 text-sm">ساعات العمل</h4>
                    <p className="text-muted-foreground text-sm">
                      الأحد - الخميس: 9:00 ص - 6:00 م
                    </p>
                    <p className="text-muted-foreground text-sm">
                      الجمعة - السبت: مغلق
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="h-64 relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800"
                  alt="خريطة الموقع"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-primary/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white px-6 py-3 rounded-xl shadow-lg">
                    <MapPin className="w-6 h-6 text-primary mx-auto" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
