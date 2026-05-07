import { motion } from 'motion/react';
import { Award, Users, Building2, TrendingUp, Shield, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  const stats = [
    { icon: Building2, value: '15,000+', label: 'عقار متاح' },
    { icon: Users, value: '50,000+', label: 'عميل راضٍ' },
    { icon: TrendingUp, value: '8,500+', label: 'عملية بيع' },
    { icon: Award, value: '450+', label: 'وكيل معتمد' }
  ];

  const values = [
    { icon: Shield, title: 'الموثوقية', description: 'نضمن لك التعامل الآمن والموثوق في جميع معاملاتك العقارية' },
    { icon: CheckCircle, title: 'الشفافية', description: 'نقدم معلومات دقيقة وواضحة عن جميع العقارات المتاحة' },
    { icon: Users, title: 'خدمة العملاء', description: 'فريقنا المحترف متاح دائماً لخدمتك ومساعدتك' },
    { icon: TrendingUp, title: 'الابتكار', description: 'نستخدم أحدث التقنيات لتوفير أفضل تجربة عقارية' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-96 bg-gradient-to-b from-primary to-primary/90 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600"
            alt="عن الشركة"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-3 sm:mb-4">عن دار العقار</h1>
            <p className="text-base sm:text-xl text-white/90 max-w-2xl">
              رواد السوق العقاري السعودي منذ عام 2015
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6">من نحن</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              دار العقار هي المنصة العقارية الرائدة في المملكة العربية السعودية، نساعد الآلاف من العملاء في العثور على عقارهم المثالي منذ عام 2015.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              نقدم مجموعة واسعة من الخدمات العقارية التي تشمل بيع وشراء وتأجير العقارات في جميع أنحاء المملكة، مع التركيز على توفير تجربة سلسة وموثوقة لجميع عملائنا.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              فريقنا المحترف من الوكلاء المعتمدين مستعد دائماً لتقديم المشورة والدعم لضمان اتخاذك القرار الصحيح.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
              alt="مبنى الشركة"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-6 sm:p-12 mb-12 sm:mb-20">
          <h2 className="text-center mb-12">أرقامنا تتحدث</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                  >
                    <Icon className="w-10 h-10 text-primary" />
                  </motion.div>
                  <div className="text-3xl mb-2 text-primary">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mb-12 sm:mb-20">
          <h2 className="text-center mb-12">قيمنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-premium-hover transition-all"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center mb-4"
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3 className="mb-3 text-lg">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-12 text-center text-white"
        >
          <h2 className="text-white mb-4">انضم إلينا اليوم</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            ابدأ رحلتك في عالم العقارات مع المنصة الأكثر موثوقية في المملكة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/properties">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-primary hover:bg-gray-50 rounded-xl transition-all shadow-lg"
              >
                تصفح العقارات
              </motion.button>
            </Link>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-primary rounded-xl transition-all"
              >
                تواصل معنا
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
