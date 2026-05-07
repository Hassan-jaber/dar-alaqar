import { MapPin, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FeaturedProjectProps {
  image: string;
  title: string;
  location: string;
  priceRange: string;
  units: string;
  deliveryDate: string;
}

export function FeaturedProject({
  image,
  title,
  location,
  priceRange,
  units,
  deliveryDate
}: FeaturedProjectProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-border group">
      <div className="relative overflow-hidden h-64">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 right-4 left-4">
          <h3 className="text-white mb-1">{title}</h3>
          <div className="flex items-center gap-1 text-white/90">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{location}</span>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm text-muted-foreground mb-1">السعر يبدأ من</div>
            <div className="text-accent">{priceRange}</div>
          </div>
          <div className="text-left">
            <div className="text-sm text-muted-foreground mb-1">الوحدات</div>
            <div>{units}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-muted-foreground mb-4">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">التسليم: {deliveryDate}</span>
        </div>

        <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-md transition-colors">
          اعرف المزيد
        </button>
      </div>
    </div>
  );
}
