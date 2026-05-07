import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import {
  Bed, Bath, MapPin, Heart, Share2, Phone, MessageCircle,
  ArrowRight, CheckCircle, Star, User, Mail, Calendar, Home
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PropertyCardPremium } from '../components/PropertyCardPremium';
import { useFavorites } from '../context/FavoritesContext';
import { properties, agents } from '../data/mockData';

export function PropertyDetails() {
  const { id } = useParams();
  const propertyId = parseInt(id || '1');
  const property = properties.find(p => p.id === propertyId);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [selectedImage, setSelectedImage] = useState(0);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4">العقار غير موجود</h2>
          <Link to="/properties">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl">
              العودة إلى العقارات
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const agent = agents.find(a => a.id === property.agentId);
  const similarProperties = properties.filter(p =>
    p.id !== property.id &&
    p.city === property.city &&
    p.type === property.type
  ).slice(0, 3);

  const favorite = isFavorite(property.id);

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(property.id);
    } else {
      addFavorite(property.id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/properties">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <ArrowRight className="w-5 h-5" />
              العودة إلى العقارات
            </button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
              <div className="relative h-96 sm:h-[500px]">
                <ImageWithFallback
                  src={property.images?.[selectedImage] || property.image}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 right-4 flex gap-2">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-xl shadow-lg">
                    {property.type}
                  </div>
                  {property.isNew && (
                    <div className="bg-accent text-white px-4 py-2 rounded-xl shadow-lg">
                      جديد
                    </div>
                  )}
                </div>

                <div className="absolute top-4 left-4 flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleFavorite}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all ${
                      favorite
                        ? 'bg-red-500 text-white'
                        : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-6 h-6 ${favorite ? 'fill-current' : ''}`} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg hover:bg-white transition-all"
                  >
                    <Share2 className="w-6 h-6 text-gray-600" />
                  </motion.button>
                </div>
              </div>

              {property.images && property.images.length > 1 && (
                <div className="p-4 grid grid-cols-4 gap-3">
                  {property.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <ImageWithFallback
                        src={img}
                        alt={`صورة ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl mb-2">{property.title}</h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-5 h-5" />
                    <span>{property.location}</span>
                  </div>
                </div>
                {property.isVerified && (
                  <div className="flex items-center gap-2 text-primary bg-primary/5 px-4 py-2 rounded-xl">
                    <CheckCircle className="w-5 h-5 fill-current" />
                    <span className="text-sm">موثق</span>
                  </div>
                )}
              </div>

              <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-border">
                <span className="text-2xl sm:text-4xl text-primary">{property.price}</span>
                <span className="text-xl text-muted-foreground">ريال</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 pb-8 border-b border-border">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Bed className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-muted-foreground mb-1">غرف النوم</div>
                  <div className="text-xl">{property.bedrooms}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Bath className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-muted-foreground mb-1">الحمامات</div>
                  <div className="text-xl">{property.bathrooms}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Home className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="text-sm text-muted-foreground mb-1">المساحة</div>
                  <div className="text-xl">{property.area}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <Star className="w-6 h-6 mx-auto mb-2 text-accent fill-current" />
                  <div className="text-sm text-muted-foreground mb-1">التقييم</div>
                  <div className="text-xl">{property.rating}</div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="mb-4">الوصف</h3>
                <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              </div>

              {property.features && property.features.length > 0 && (
                <div>
                  <h3 className="mb-4">المميزات</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
              <h3 className="mb-4">الموقع</h3>
              <div className="h-64 bg-gray-200 rounded-xl overflow-hidden relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200"
                  alt="خريطة الموقع"
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-primary text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    <span>{property.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            {agent && (
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 mb-6">
                <h3 className="mb-6">تواصل مع الوكيل</h3>

                <Link to={`/agent/${agent.id}`}>
                  <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                    <ImageWithFallback
                      src={agent.image}
                      alt={agent.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm">{agent.name}</h4>
                        {agent.verified && (
                          <CheckCircle className="w-4 h-4 text-primary fill-current" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{agent.specialty}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-4 h-4 text-accent fill-current" />
                        <span className="text-sm">{agent.rating}</span>
                        <span className="text-sm text-muted-foreground">({agent.reviews} تقييم)</span>
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="space-y-3">
                  {agent.phone && (
                    <>
                      <motion.a
                        href={`tel:${agent.phone}`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-xl transition-all shadow-sm"
                      >
                        <Phone className="w-5 h-5" />
                        اتصل الآن
                      </motion.a>

                      <motion.a
                        href={`https://wa.me/966${agent.phone.substring(1)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3.5 rounded-xl transition-all shadow-sm"
                      >
                        <MessageCircle className="w-5 h-5" />
                        واتساب
                      </motion.a>
                    </>
                  )}

                  {agent.email && (
                    <motion.a
                      href={`mailto:${agent.email}`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2 w-full bg-secondary hover:bg-gray-100 text-foreground px-6 py-3.5 rounded-xl transition-all border border-border"
                    >
                      <Mail className="w-5 h-5" />
                      إرسال بريد
                    </motion.a>
                  )}
                </div>

                <div className="mt-6 pt-6 border-t border-border space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>عدد العقارات</span>
                    <span className="text-foreground">{agent.properties}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>التقييمات</span>
                    <span className="text-foreground">{agent.reviews}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {similarProperties.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6">عقارات مشابهة</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProperties.map(prop => (
                <PropertyCardPremium key={prop.id} {...prop} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
