import { Shield, BarChart, Award, CheckCircle, Users, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';

const features = [
  {
    icon: Shield,
    title: 'عقارات موثقة',
    description: 'جميع العقارات معتمدة وموثقة بشكل قانوني',
    colorClass: 'from-primary/10 to-primary/5 border-primary/20 hover:border-primary/40',
    iconClass: 'from-primary to-primary/80'
  },
  {
    icon: BarChart,
    title: 'بيانات دقيقة',
    description: 'معلومات محدثة وأسعار حقيقية للسوق',
    colorClass: 'from-accent/10 to-accent/5 border-accent/20 hover:border-accent/40',
    iconClass: 'from-accent to-accent/80'
  },
  {
    icon: Award,
    title: 'تقييم ذكي',
    description: 'أدوات تقييم متقدمة لمساعدتك في اتخاذ القرار',
    colorClass: 'from-primary/10 to-primary/5 border-primary/20 hover:border-primary/40',
    iconClass: 'from-primary to-primary/80'
  },
  {
    icon: CheckCircle,
    title: 'معاملات آمنة',
    description: 'ضمان حماية حقوقك في جميع المعاملات',
    colorClass: 'from-accent/10 to-accent/5 border-accent/20 hover:border-accent/40',
    iconClass: 'from-accent to-accent/80'
  },
  {
    icon: Users,
    title: 'خدمة عملاء متميزة',
    description: 'فريق محترف لخدمتك على مدار الساعة',
    colorClass: 'from-primary/10 to-primary/5 border-primary/20 hover:border-primary/40',
    iconClass: 'from-primary to-primary/80'
  },
  {
    icon: TrendingUp,
    title: 'تحليلات السوق',
    description: 'تقارير شاملة عن اتجاهات السوق العقاري',
    colorClass: 'from-accent/10 to-accent/5 border-accent/20 hover:border-accent/40',
    iconClass: 'from-accent to-accent/80'
  }
];

export function TrustSection() {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="mb-2">لماذا دار العقار؟</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            نقدم لك أفضل تجربة عقارية بمعايير عالمية وخدمات متميزة
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`bg-gradient-to-br ${feature.colorClass} rounded-2xl p-5 sm:p-6 border transition-all duration-300 group`}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${feature.iconClass} rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </motion.div>

                <h3 className="mb-2 group-hover:text-primary transition-colors text-sm sm:text-base">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 sm:mt-12 bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 sm:p-8 lg:p-12 text-center shadow-2xl"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-white text-xl sm:text-2xl lg:text-3xl mb-3 sm:mb-4 leading-tight">
              انضم إلى أكثر من 50,000 عميل راضٍ
            </h3>
            <p className="text-white/90 mb-6 sm:mb-8 text-sm sm:text-base">
              نساعدك في العثور على عقارك المثالي بكل سهولة وثقة
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/properties" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-white text-primary hover:bg-gray-50 rounded-xl transition-all shadow-lg text-sm sm:text-base min-h-[48px]"
                >
                  ابدأ البحث الآن
                </motion.button>
              </Link>
              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-white text-white hover:bg-white hover:text-primary rounded-xl transition-all text-sm sm:text-base min-h-[48px]"
                >
                  تحدث مع خبير
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
