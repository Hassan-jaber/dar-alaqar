import { Bed, Bath, MapPin, Phone, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PropertyCardProps {
  image: string;
  price: string;
  title: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  type: string;
  area: string;
}

export function PropertyCard({
  image,
  price,
  title,
  location,
  bedrooms,
  bathrooms,
  type,
  area
}: PropertyCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-border group">
      <div className="relative overflow-hidden h-44 sm:h-48">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2.5 py-1 rounded-md text-sm">
          {type}
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="flex items-baseline justify-between mb-2 gap-2">
          <span className="text-primary text-sm sm:text-base font-medium">{price} ريال</span>
          <span className="text-xs sm:text-sm text-muted-foreground flex-shrink-0">{area}</span>
        </div>

        <h3 className="mb-2 line-clamp-1 text-sm sm:text-base">{title}</h3>

        <div className="flex items-center gap-1 text-muted-foreground mb-3">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="text-xs sm:text-sm line-clamp-1">{location}</span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 mb-4 text-muted-foreground">
          <div className="flex items-center gap-1">
            <Bed className="w-3.5 h-3.5" />
            <span className="text-xs sm:text-sm">{bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-3.5 h-3.5" />
            <span className="text-xs sm:text-sm">{bathrooms}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white px-2 sm:px-4 py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors text-xs sm:text-sm min-h-[40px]">
            <MessageCircle className="w-4 h-4 flex-shrink-0" />
            <span>واتساب</span>
          </button>
          <button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground px-2 sm:px-4 py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors text-xs sm:text-sm min-h-[40px]">
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>اتصل</span>
          </button>
        </div>
      </div>
    </div>
  );
}
