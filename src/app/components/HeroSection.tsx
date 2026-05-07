import { useState } from 'react';
import { Search, MapPin, Building2, Home, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router';

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<'buy' | 'rent' | 'projects'>('buy');
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate('/properties');
  };

  return (
    <section className="relative min-h-[600px] sm:min-h-[720px] lg:min-h-[920px] flex items-center overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{
          duration: 20,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600)',
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/85"></div>

        {/* Premium light effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,169,97,0.18),transparent_30%)]"></div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_30%)]"></div>
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-16 lg:py-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-4 sm:mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-white/80 text-xs sm:text-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            المنصة العقارية الأولى في السعودية
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 sm:mb-8 lg:mb-10"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-[1.1] tracking-tight"
          >
            ابحث عن{' '}
            <span className="relative inline-block px-1 sm:px-2">
              <span className="relative z-10 bg-gradient-to-r from-[#D6B36A] via-[#E7C987] to-[#C9A961] bg-clip-text text-transparent">
                عقارك المثالي
              </span>

              <motion.span
                className="absolute -bottom-2 sm:-bottom-3 left-0 right-0 h-[3px] sm:h-[5px] bg-gradient-to-r from-transparent via-accent to-transparent rounded-full blur-[1px]"
                initial={{ scaleX: 0, originX: 1 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.6,
                  ease: 'easeOut',
                }}
              />
            </span>{' '}
            في السعودية
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-base sm:text-lg lg:text-2xl max-w-3xl mx-auto leading-relaxed px-2 sm:px-4 font-light"
          >
            آلاف العقارات المتاحة للبيع والإيجار في جميع أنحاء المملكة
          </motion.p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-5xl mx-auto"
        >
          <div
            className="bg-white/92 backdrop-blur-2xl rounded-2xl sm:rounded-[32px] p-4 sm:p-5 lg:p-7 xl:p-8 border border-white/30"
            style={{
              boxShadow: `
                0 25px 80px rgba(0,0,0,0.28),
                0 8px 30px rgba(0,0,0,0.18),
                0 1px 0 rgba(255,255,255,0.2) inset
              `,
            }}
          >
            {/* Tabs */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5 sm:mb-7 bg-[#F7F7F7] p-1 sm:p-2 rounded-xl sm:rounded-2xl">
              {[
                { key: 'buy', label: 'شراء', icon: Home },
                { key: 'rent', label: 'إيجار', icon: Building2 },
                { key: 'projects', label: 'مشاريع', icon: TrendingUp },
              ].map(({ key, label, icon: Icon }) => (
                <motion.button
                  key={key}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(key as any)}
                  className="relative flex-1 px-1 sm:px-2 lg:px-6 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2 min-h-[44px] sm:min-h-[52px]"
                >
                  {activeTab === key && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-primary to-primary/90 rounded-lg sm:rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
                      transition={{
                        type: 'spring',
                        bounce: 0.15,
                        duration: 0.6,
                      }}
                    />
                  )}

                  <Icon
                    className={`w-4 h-4 sm:w-5 sm:h-5 relative z-10 transition-all duration-200 ${
                      activeTab === key ? 'text-white' : 'text-gray-600'
                    }`}
                  />

                  <span
                    className={`relative z-10 transition-all duration-200 font-medium text-xs sm:text-sm lg:text-base ${
                      activeTab === key ? 'text-white' : 'text-gray-600'
                    }`}
                  >
                    {label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Search Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
              {[
                {
                  label: 'المدينة',
                  options: [
                    'المدينة',
                    'الرياض',
                    'جدة',
                    'الدمام',
                    'مكة المكرمة',
                    'المدينة المنورة',
                    'الخبر',
                  ],
                },
                {
                  label: 'الحي',
                  options: [
                    'الحي',
                    'الملقا',
                    'النرجس',
                    'الياسمين',
                    'العليا',
                    'الشاطئ',
                    'أبحر الشمالية',
                  ],
                },
                {
                  label: 'نوع العقار',
                  options: [
                    'نوع العقار',
                    'شقة',
                    'فيلا',
                    'دوبلكس',
                    'أرض',
                    'عمارة',
                    'قصر',
                  ],
                },
                {
                  label: 'السعر',
                  options: [
                    'السعر',
                    'أقل من 500,000',
                    '500,000 - 1,000,000',
                    '1,000,000 - 2,000,000',
                    '2,000,000 - 3,000,000',
                    'أكثر من 3,000,000',
                  ],
                },
              ].map((field) => (
                <select
                  key={field.label}
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-white border border-gray-200 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer hover:border-gray-300 text-sm sm:text-base min-h-[48px] sm:min-h-[56px]"
                  style={{
                    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
                  }}
                >
                  {field.options.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSearch}
              className="w-full px-6 sm:px-8 py-4 sm:py-5 bg-gradient-to-r from-[#C9A961] via-[#D6B36A] to-[#B89245] text-white rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 sm:gap-3 transition-all relative overflow-hidden min-h-[52px] sm:min-h-[58px]"
              style={{
                boxShadow: `
                  0 12px 35px rgba(201,169,97,0.45),
                  0 4px 12px rgba(0,0,0,0.12)
                `,
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.6 }}
              />

              <Search className="w-4 h-4 sm:w-5 sm:h-5 relative z-10 flex-shrink-0" />

              <span className="text-sm sm:text-base lg:text-lg font-medium relative z-10">
                ابحث عن عقارك الآن
              </span>
            </motion.button>

            {/* Popular Cities */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200"
            >
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 flex-shrink-0" />
                <span className="text-gray-600 text-xs sm:text-sm">
                  المدن الأكثر بحثاً:
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {['الرياض', 'جدة', 'الدمام', 'مكة المكرمة'].map(
                  (city, index) => (
                    <Link key={city} to="/properties">
                      <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 + index * 0.1 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-3 sm:px-4 py-2 bg-gray-100 hover:bg-primary hover:text-white text-gray-700 rounded-lg sm:rounded-xl text-xs sm:text-sm transition-all shadow-sm hover:shadow-md min-h-[36px] sm:min-h-[40px] flex items-center"
                      >
                        {city}
                      </motion.button>
                    </Link>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 sm:mt-8 lg:mt-10 grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:flex lg:justify-center lg:gap-4 xl:gap-5 lg:max-w-[640px] xl:max-w-[740px] 2xl:max-w-[820px] mx-auto"
        >
          {[
            { label: 'عقار متاح', value: '15,000+' },
            { label: 'عميل راضٍ', value: '50,000+' },
            { label: 'وكيل معتمد', value: '450+' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="text-center cursor-default backdrop-blur-md bg-white/10 border border-white/10 rounded-lg sm:rounded-xl lg:rounded-2xl px-2 sm:px-3 md:px-4 lg:px-5 xl:px-6 py-2.5 sm:py-3 md:py-3.5 lg:py-4 flex-none min-w-[95px] sm:min-w-[110px] md:min-w-[130px] lg:min-w-[150px] xl:min-w-[170px] max-w-[110px] sm:max-w-[130px] md:max-w-[150px] lg:max-w-[170px] xl:max-w-[190px]"
            >
              <div
                className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-1"
                style={{
                  background:
                    'linear-gradient(to bottom, #ffffff, rgba(255, 255, 255, 0.8))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {stat.value}
              </div>

              <div className="text-xs sm:text-sm text-white/80">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}