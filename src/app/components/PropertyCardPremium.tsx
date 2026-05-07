import { Bed, Bath, MapPin, Phone, MessageCircle, Heart, CheckCircle, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useFavorites } from '../context/FavoritesContext';

interface PropertyCardPremiumProps {
  id: number;
  image: string;
  price: string;
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  type: string;
  area: string;
  isNew?: boolean;
  isVerified?: boolean;
  rating?: number;
}

export function PropertyCardPremium({
  id,
  image,
  price,
  title,
  location,
  bedrooms,
  bathrooms,
  type,
  area,
  isNew = false,
  isVerified = false,
  rating = 4.5
}: PropertyCardPremiumProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(id);

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-premium-hover transition-all duration-300 overflow-hidden border border-border group cursor-pointer"
    >
      <Link to={`/property/${id}`}>
        <div className="relative overflow-hidden h-48 sm:h-56">
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.6 }}
            className="h-full"
          >
            <ImageWithFallback
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          <div className="absolute top-3 right-3 flex gap-1.5 sm:gap-2">
            {isNew && (
              <div className="bg-accent text-white px-2.5 py-1 rounded-lg text-xs sm:text-sm shadow-lg">
                جديد
              </div>
            )}
            <div className="bg-primary text-primary-foreground px-2.5 py-1 rounded-lg text-xs sm:text-sm shadow-lg">
              {type}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite();
            }}
            className={`absolute top-3 left-3 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
              favorite
                ? 'bg-red-500 text-white'
                : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:text-red-500'
            }`}
          >
            <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${favorite ? 'fill-current' : ''}`} />
          </motion.button>

          {/* Hover action buttons - only shown on non-touch via opacity */}
          <div className="absolute bottom-3 right-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
            <div className="flex gap-2">
              <button className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg text-sm">
                <MessageCircle className="w-4 h-4" />
                واتساب
              </button>
              <button className="flex-1 bg-white hover:bg-gray-50 text-primary px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg text-sm">
                <Phone className="w-4 h-4" />
                اتصل
              </button>
            </div>
          </div>
        </div>
      </Link>

      <div className="p-4 sm:p-5">
        <Link to={`/property/${id}`}>
          <div className="flex items-center justify-between mb-2 sm:mb-3 gap-2">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="text-primary text-lg sm:text-xl font-medium truncate">{price}</span>
              <span className="text-xs sm:text-sm text-muted-foreground flex-shrink-0">ريال</span>
            </div>
            {isVerified && (
              <div className="flex items-center gap-1 text-primary flex-shrink-0">
                <CheckCircle className="w-4 h-4 fill-current" />
                <span className="text-xs">موثق</span>
              </div>
            )}
          </div>

          <h3 className="mb-2 line-clamp-1 group-hover:text-primary transition-colors text-sm sm:text-base">
            {title}
          </h3>

          <div className="flex items-center gap-1 text-muted-foreground mb-3">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-xs sm:text-sm line-clamp-1">{location}</span>
          </div>
        </Link>

        <div className="flex items-center justify-between mb-3 sm:mb-4 pb-3 sm:pb-4 border-b border-border">
          <div className="flex items-center gap-3 sm:gap-4 text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Bed className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm">{bedrooms}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm">{bathrooms}</span>
            </div>
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground">{area}</span>
        </div>

        {/* Mobile contact buttons - always visible on mobile */}
        <div className="flex gap-2 mb-3 sm:hidden">
          <button className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white px-3 py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-sm text-xs min-h-[40px]">
            <MessageCircle className="w-3.5 h-3.5" />
            واتساب
          </button>
          <button className="flex-1 bg-secondary hover:bg-gray-100 text-foreground px-3 py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all border border-border text-xs min-h-[40px]">
            <Phone className="w-3.5 h-3.5" />
            اتصل
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent fill-current" />
            <span className="text-xs sm:text-sm">{rating}</span>
          </div>
          <Link to={`/property/${id}`} className="text-primary hover:text-primary/80 text-xs sm:text-sm transition-colors">
            عرض التفاصيل ←
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
