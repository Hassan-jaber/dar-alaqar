import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Grid3x3, List, SlidersHorizontal, X } from 'lucide-react';
import { PropertyCardPremium } from '../components/PropertyCardPremium';
import { FilterSidebarPremium } from '../components/FilterSidebarPremium';
import { ListingsLoading } from '../components/LoadingSkeleton';
import { properties } from '../data/mockData';

export function Listings() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-3">
          <div>
            <h1 className="mb-1 text-xl sm:text-2xl">جميع العقارات</h1>
            <p className="text-muted-foreground text-sm">تصفح {properties.length} عقار متاح</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-border rounded-xl hover:bg-gray-50 transition-colors text-sm min-h-[44px]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              الفلاتر
            </button>

            <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-border">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 sm:px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all text-sm min-h-[36px] ${
                  viewMode === 'grid'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Grid3x3 className="w-4 h-4" />
                <span className="hidden sm:inline">شبكة</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 sm:px-4 py-2 rounded-lg flex items-center gap-1.5 transition-all text-sm min-h-[36px] ${
                  viewMode === 'list'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">قائمة</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Filter Overlay */}
        <AnimatePresence>
          {showFilters && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowFilters(false)}
                className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 bottom-0 w-80 max-w-[90vw] bg-white z-50 lg:hidden overflow-y-auto shadow-2xl"
              >
                <div className="p-4 border-b border-border flex items-center justify-between sticky top-0 bg-white">
                  <h3 className="font-medium">الفلاتر</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-4">
                  <FilterSidebarPremium />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Content */}
        <div className="flex gap-6 lg:gap-8">
          {/* Sidebar - Desktop only */}
          <aside className="hidden lg:block w-72 xl:w-80 flex-shrink-0">
            <FilterSidebarPremium />
          </aside>

          <div className="flex-1 min-w-0">
            {loading ? (
              <ListingsLoading />
            ) : (
              <div className={`grid gap-4 sm:gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {properties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <PropertyCardPremium {...property} />
                  </motion.div>
                ))}
              </div>
            )}

            {!loading && (
              <div className="flex justify-center mt-8 sm:mt-10">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-xl transition-all shadow-sm hover:shadow-lg text-sm sm:text-base min-h-[48px]"
                >
                  تحميل المزيد من العقارات
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
