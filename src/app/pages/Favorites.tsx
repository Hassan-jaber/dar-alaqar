import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { PropertyCardPremium } from '../components/PropertyCardPremium';
import { useFavorites } from '../context/FavoritesContext';
import { properties } from '../data/mockData';

export function Favorites() {
  const { favorites } = useFavorites();

  const favoriteProperties = properties.filter(p => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2 flex items-center gap-3">
              <Heart className="w-8 h-8 text-red-500 fill-current" />
              المفضلة
            </h1>
            <p className="text-muted-foreground">
              {favoriteProperties.length > 0
                ? `لديك ${favoriteProperties.length} عقار في المفضلة`
                : 'لا توجد عقارات في المفضلة'}
            </p>
          </div>
        </div>

        {favoriteProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <PropertyCardPremium {...property} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-premium p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Heart className="w-12 h-12 text-gray-400" />
            </motion.div>
            <h3 className="mb-2">لا توجد عقارات في المفضلة</h3>
            <p className="text-muted-foreground mb-6">
              ابدأ بإضافة عقارات إلى المفضلة لتتمكن من الوصول إليها بسهولة لاحقاً
            </p>
            <Link to="/properties">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-all shadow-lg"
              >
                تصفح العقارات
              </motion.button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
