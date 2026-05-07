import { Link } from 'react-router';
import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { PropertyCardPremium } from '../components/PropertyCardPremium';
import { FeaturedProjectPremium } from '../components/FeaturedProjectPremium';
import { MapSection } from '../components/MapSection';
import { AgentsSection } from '../components/AgentsSection';
import { TrustSection } from '../components/TrustSection';
import { StatsSection } from '../components/StatsSection';
import { properties, featuredProjects } from '../data/mockData';

export function Home() {
  const featuredProperties = properties.slice(0, 6);

  return (
    <>
      <HeroSection />

      {/* Featured Properties */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-10 gap-4"
          >
            <div>
              <h2 className="mb-1 sm:mb-2">عقارات مميزة</h2>
              <p className="text-muted-foreground text-sm sm:text-base">اكتشف أفضل العروض العقارية في المملكة</p>
            </div>
            <Link to="/properties" className="flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-primary text-primary-foreground rounded-xl shadow-lg hover:shadow-xl transition-all text-sm sm:text-base"
              >
                عرض جميع العقارات
              </motion.button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {featuredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <PropertyCardPremium {...property} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="mb-2">مشاريع مميزة</h2>
            <p className="text-muted-foreground text-sm sm:text-base">استثمر في أحدث المشاريع العقارية في المملكة</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <FeaturedProjectPremium {...project} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      <MapSection />

      <AgentsSection />

      <TrustSection />

      {/* CTA Section */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white mb-4 sm:mb-6 text-2xl sm:text-3xl lg:text-4xl leading-tight">
              هل تريد بيع أو تأجير عقارك؟
            </h2>
            <p className="text-white/90 mb-7 sm:mb-10 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
              انضم إلى آلاف المالكين الذين اختاروا منصتنا لبيع وتأجير عقاراتهم بسرعة وسهولة مع أفضل الأسعار
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/add-property" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-white text-primary hover:bg-gray-50 rounded-xl transition-all shadow-2xl text-sm sm:text-base"
                >
                  أضف عقارك الآن
                </motion.button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 border-2 border-white text-white hover:bg-white hover:text-primary rounded-xl transition-all text-sm sm:text-base"
                >
                  تحدث مع خبير
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
