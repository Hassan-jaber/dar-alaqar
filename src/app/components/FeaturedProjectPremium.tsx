import { MapPin, Calendar, TrendingUp, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FeaturedProjectPremiumProps {
  image: string;
  title: string;
  location: string;
  priceRange: string;
  units: string;
  deliveryDate: string;
  completion: number;
}

export function FeaturedProjectPremium({
  image,
  title,
  location,
  priceRange,
  units,
  deliveryDate,
  completion
}: FeaturedProjectPremiumProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-premium-hover transition-all duration-300 border border-border group cursor-pointer"
    >
      <div className="relative overflow-hidden h-56 sm:h-72">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="h-full"
        >
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

        <div className="absolute top-4 right-4">
          <div className="bg-accent/90 backdrop-blur-sm text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl shadow-lg flex items-center gap-1.5 sm:gap-2">
            <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm">مشروع مميز</span>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 left-0 p-4 sm:p-6">
          <h3 className="text-white mb-1.5 sm:mb-2 text-lg sm:text-2xl line-clamp-1">{title}</h3>
          <div className="flex items-center gap-2 text-white/90 text-sm">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{location}</span>
          </div>
        </div>

        <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex items-center justify-center">
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white text-primary px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl shadow-xl flex items-center gap-2 text-sm sm:text-base"
          >
            <span>استكشف المشروع</span>
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5">
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-3 sm:p-4 rounded-xl border border-primary/20">
            <div className="text-xs text-muted-foreground mb-1">السعر يبدأ من</div>
            <div className="text-accent text-base sm:text-xl truncate">{priceRange}</div>
          </div>
          <div className="bg-gradient-to-br from-accent/5 to-accent/10 p-3 sm:p-4 rounded-xl border border-accent/20">
            <div className="text-xs text-muted-foreground mb-1">الوحدات</div>
            <div className="text-primary text-base sm:text-xl">{units}</div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3 sm:mb-4 gap-2">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-xs sm:text-sm">التسليم: {deliveryDate}</span>
          </div>
          <div className="text-xs sm:text-sm text-primary flex-shrink-0">{completion}% مكتمل</div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2 mb-4 sm:mb-4">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${completion}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="bg-gradient-to-r from-primary to-accent h-1.5 sm:h-2 rounded-full"
          ></motion.div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 sm:py-3 rounded-xl transition-all shadow-sm text-sm sm:text-base min-h-[44px]"
        >
          احجز الآن
        </motion.button>
      </div>
    </motion.div>
  );
}
