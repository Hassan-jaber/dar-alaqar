import { Building2, Phone, Mail, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

const BRAND = 'دار العقار';
const TAGLINE = 'منصتك العقارية الموثوقة في المملكة';
const EMAIL = 'info@dar-alaqar.com';
const PHONE = '920 012 345';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0a3d2a] to-[#071f15] text-white">
      {/* upper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">

          {/* Brand block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-2 lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                <Building2 className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <div className="text-base sm:text-lg font-semibold">{BRAND}</div>
                <div className="text-xs text-white/60">{TAGLINE}</div>
              </div>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-5">
              نساعدك في العثور على عقارك المثالي بيعاً وإيجاراً مع فريق من أفضل الوكلاء المعتمدين في المملكة.
            </p>
            <div className="flex gap-2.5">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-white/10 hover:bg-accent rounded-xl flex items-center justify-center transition-all"
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="mb-4 text-accent text-sm font-medium">روابط سريعة</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {[
                { label: 'عن الشركة', path: '/about' },
                { label: 'جميع العقارات', path: '/properties' },
                { label: 'الوكلاء المعتمدون', path: '/agents' },
                { label: 'إضافة عقار', path: '/add-property' },
                { label: 'المفضلة', path: '/favorites' },
                { label: 'تواصل معنا', path: '/contact' },
              ].map(item => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-white/65 hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Cities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="mb-4 text-accent text-sm font-medium">المدن الرئيسية</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {['الرياض', 'جدة', 'الدمام', 'مكة المكرمة', 'المدينة المنورة', 'الخبر', 'الطائف', 'أبها'].map(city => (
                <li key={city}>
                  <a href="#" className="text-white/65 hover:text-white transition-colors hover:translate-x-1 inline-block">
                    {city}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="mb-4 text-accent text-sm font-medium">تواصل معنا</h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li>
                <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="flex items-start gap-3 text-white/65 hover:text-white transition-colors group">
                  <div className="w-8 h-8 bg-white/10 group-hover:bg-accent rounded-lg flex items-center justify-center flex-shrink-0 transition-colors mt-0.5">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-white/50 text-[11px] mb-0.5">الخط الساخن</div>
                    <div>{PHONE}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 text-white/65 hover:text-white transition-colors group">
                  <div className="w-8 h-8 bg-white/10 group-hover:bg-accent rounded-lg flex items-center justify-center flex-shrink-0 transition-colors mt-0.5">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-white/50 text-[11px] mb-0.5">البريد الإلكتروني</div>
                    <div className="break-all">{EMAIL}</div>
                  </div>
                </a>
              </li>
            </ul>

            {/* App badges placeholder */}
            <div className="mt-5 space-y-2">
              <div className="bg-white/10 border border-white/15 rounded-xl px-3 py-2 flex items-center gap-2 cursor-pointer hover:bg-white/15 transition-colors">
                <span className="text-lg">📱</span>
                <div>
                  <div className="text-[10px] text-white/60">حمّل التطبيق</div>
                  <div className="text-xs font-medium">App Store</div>
                </div>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-xl px-3 py-2 flex items-center gap-2 cursor-pointer hover:bg-white/15 transition-colors">
                <span className="text-lg">🤖</span>
                <div>
                  <div className="text-[10px] text-white/60">حمّل التطبيق</div>
                  <div className="text-xs font-medium">Google Play</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* lower */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/45 text-center sm:text-right">
            © 2026 {BRAND}. جميع الحقوق محفوظة.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs text-white/45">
            {['الشروط والأحكام', 'سياسة الخصوصية', 'سياسة ملفات تعريف الارتباط'].map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
