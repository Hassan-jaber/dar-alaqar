import { useState } from 'react';
import { Map as MapIcon, List, MapPin, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Property {
  id: number;
  title: string;
  price: string;
  lat: number;
  lng: number;
}

const mockProperties: Property[] = [
  { id: 1, title: 'شقة فاخرة في الملقا', price: '1,200,000', lat: 24.7686, lng: 46.6544 },
  { id: 2, title: 'فيلا عصرية في النرجس', price: '3,500,000', lat: 24.7854, lng: 46.6289 },
  { id: 3, title: 'دوبلكس راقي في الياسمين', price: '2,800,000', lat: 24.7543, lng: 46.6398 },
  { id: 4, title: 'شقة للإيجار في العليا', price: '45,000', lat: 24.7234, lng: 46.6753 },
];

export function MapSection() {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          <div>
            <h2 className="mb-1 sm:mb-2">استكشف العقارات على الخريطة</h2>
            <p className="text-muted-foreground text-sm sm:text-base">اعثر على عقارك المثالي في الموقع الذي تريد</p>
          </div>

          <div className="flex gap-1.5 bg-white rounded-xl p-1 shadow-sm border border-border self-start sm:self-auto">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 sm:px-4 py-2 rounded-lg flex items-center gap-1.5 sm:gap-2 transition-all text-sm min-h-[40px] ${
                viewMode === 'list'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List className="w-4 h-4" />
              قائمة
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 sm:px-4 py-2 rounded-lg flex items-center gap-1.5 sm:gap-2 transition-all text-sm min-h-[40px] ${
                viewMode === 'map'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <MapIcon className="w-4 h-4" />
              خريطة
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'map' ? (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-border h-[380px] sm:h-[500px] lg:h-[600px]"
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200)',
                }}
              >
                <div className="absolute inset-0 bg-primary/10"></div>

                {mockProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1, type: 'spring' }}
                    className="absolute"
                    style={{
                      top: `${20 + index * 15}%`,
                      right: `${25 + index * 12}%`,
                    }}
                  >
                    <motion.button
                      whileHover={{ scale: 1.2 }}
                      onClick={() => setSelectedProperty(selectedProperty === property.id ? null : property.id)}
                      className={`relative ${selectedProperty === property.id ? 'z-20' : 'z-10'}`}
                    >
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-full flex items-center justify-center shadow-lg border-2 sm:border-4 border-white">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                      </div>

                      <AnimatePresence>
                        {selectedProperty === property.id && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.9 }}
                            className="absolute top-10 sm:top-12 left-1/2 -translate-x-1/2 w-52 sm:w-64 bg-white rounded-xl shadow-2xl p-3 sm:p-4 border border-border"
                          >
                            <div className="text-xs sm:text-sm mb-1">{property.title}</div>
                            <div className="text-primary text-sm">{property.price} ريال</div>
                            <button className="mt-2 sm:mt-3 w-full bg-primary text-primary-foreground px-4 py-2 rounded-lg text-xs sm:text-sm hover:bg-primary/90 transition-colors">
                              عرض التفاصيل
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </motion.div>
                ))}

                <button className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white/90 backdrop-blur-sm hover:bg-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg shadow-lg flex items-center gap-1.5 sm:gap-2 transition-all text-xs sm:text-sm">
                  <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  ملء الشاشة
                </button>

                <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 bg-white/90 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg shadow-lg">
                  <span className="text-xs sm:text-sm">{mockProperties.length} عقار متاح في هذه المنطقة</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
            >
              {mockProperties.map((property) => (
                <motion.div
                  key={property.id}
                  whileHover={{ scale: 1.01 }}
                  className="bg-white rounded-xl p-4 sm:p-5 shadow-sm hover:shadow-lg transition-all border border-border cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3 gap-2">
                    <div className="min-w-0">
                      <h4 className="mb-1 text-sm sm:text-base line-clamp-1">{property.title}</h4>
                      <div className="flex items-center gap-1 text-muted-foreground text-xs sm:text-sm">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>الرياض</span>
                      </div>
                    </div>
                    <div className="text-primary text-sm sm:text-base flex-shrink-0">{property.price} ريال</div>
                  </div>
                  <button className="w-full bg-secondary hover:bg-primary hover:text-primary-foreground px-4 py-2.5 rounded-lg transition-all text-sm min-h-[40px]">
                    عرض على الخريطة
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
