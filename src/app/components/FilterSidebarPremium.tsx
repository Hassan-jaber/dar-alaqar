import { useState } from 'react';
import { ChevronDown, ChevronUp, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function FilterSidebarPremium() {
  const [sections, setSections] = useState<Record<string, boolean>>({
    price: true,
    type: true,
    rooms: true,
    city: true
  });

  const [priceRange, setPriceRange] = useState([0, 5000000]);

  const toggleSection = (key: string) => {
    setSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 rounded-2xl shadow-premium border border-border p-6 sticky top-24">
      <div className="flex items-center gap-2 mb-6">
        <SlidersHorizontal className="w-5 h-5 text-primary" />
        <h3>تصفية النتائج</h3>
      </div>

      <div className="space-y-5">
        <div>
          <button
            onClick={() => toggleSection('price')}
            className="flex items-center justify-between w-full mb-3 text-foreground hover:text-primary transition-colors"
          >
            <span>السعر</span>
            <motion.div
              animate={{ rotate: sections.price ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>

          <AnimatePresence>
            {sections.price && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="من"
                      className="flex-1 px-3 py-2.5 bg-white rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <input
                      type="text"
                      placeholder="إلى"
                      className="flex-1 px-3 py-2.5 bg-white rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['500K', '1M', '2M', '3M+'].map(val => (
                      <button
                        key={val}
                        className="px-3 py-1.5 bg-white hover:bg-primary hover:text-primary-foreground rounded-lg text-sm border border-border transition-all"
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="border-t border-border pt-5">
          <button
            onClick={() => toggleSection('type')}
            className="flex items-center justify-between w-full mb-3 text-foreground hover:text-primary transition-colors"
          >
            <span>نوع العقار</span>
            <motion.div
              animate={{ rotate: sections.type ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>

          <AnimatePresence>
            {sections.type && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="space-y-2">
                  {['شقة', 'فيلا', 'دوبلكس', 'أرض', 'عمارة', 'قصر'].map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded accent-primary cursor-pointer"
                      />
                      <span className="text-sm group-hover:text-primary transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="border-t border-border pt-5">
          <button
            onClick={() => toggleSection('rooms')}
            className="flex items-center justify-between w-full mb-3 text-foreground hover:text-primary transition-colors"
          >
            <span>عدد الغرف</span>
            <motion.div
              animate={{ rotate: sections.rooms ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>

          <AnimatePresence>
            {sections.rooms && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-3 gap-2">
                  {['1', '2', '3', '4', '5', '6+'].map(num => (
                    <motion.button
                      key={num}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2.5 bg-white hover:bg-primary hover:text-primary-foreground rounded-xl transition-all border border-border"
                    >
                      {num}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="border-t border-border pt-5">
          <button
            onClick={() => toggleSection('city')}
            className="flex items-center justify-between w-full mb-3 text-foreground hover:text-primary transition-colors"
          >
            <span>المدينة</span>
            <motion.div
              animate={{ rotate: sections.city ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>

          <AnimatePresence>
            {sections.city && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="space-y-2">
                  {['الرياض', 'جدة', 'الدمام', 'مكة المكرمة', 'المدينة المنورة', 'الخبر'].map(city => (
                    <label key={city} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded accent-primary cursor-pointer"
                      />
                      <span className="text-sm group-hover:text-primary transition-colors">{city}</span>
                    </label>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-xl transition-all shadow-lg"
      >
        تطبيق الفلاتر
      </motion.button>

      <button className="w-full mt-3 text-muted-foreground hover:text-foreground text-sm transition-colors">
        إعادة تعيين الفلاتر
      </button>
    </div>
  );
}
