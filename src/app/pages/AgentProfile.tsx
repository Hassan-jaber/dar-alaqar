import { useParams, Link } from 'react-router';
import { motion } from 'motion/react';
import {
  Star, Phone, MessageCircle, Mail, CheckCircle,
  Award, ArrowRight, Building2, Clock, Languages, Shield
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PropertyCardPremium } from '../components/PropertyCardPremium';
import { agents, properties } from '../data/mockData';

export function AgentProfile() {
  const { id } = useParams();
  const agentId = parseInt(id || '1');
  const agent = agents.find(a => a.id === agentId);

  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="mb-4">الوكيل غير موجود</h2>
          <Link to="/agents">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl">
              العودة إلى الوكلاء
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const agentProperties = properties.filter(p => p.agentId === agent.id);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* breadcrumb */}
      <div className="bg-white border-b border-border py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/agents" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
              <ArrowRight className="w-4 h-4" />
              الوكلاء
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{agent.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6 sm:mb-8"
        >
          {/* green header strip */}
          <div className="h-24 sm:h-32 bg-gradient-to-r from-primary via-primary to-primary/80 relative">
            <div className="absolute inset-0 opacity-20"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200")', backgroundSize: 'cover', backgroundPosition: 'center' }}
            />
          </div>

          <div className="px-5 sm:px-8 pb-6 sm:pb-8">
            {/* avatar row */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12 sm:-mt-14 mb-5 sm:mb-6">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0">
                <ImageWithFallback
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full rounded-2xl object-cover border-4 border-white shadow-xl"
                  style={{
                    objectPosition: (agent as any).objectPosition || 'center top',
                    transform: `scale(${(agent as any).objectScale || '1.1'})`,
                    transformOrigin: 'center top',
                  }}
                />
                {agent.verified && (
                  <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-primary rounded-full flex items-center justify-center border-2 border-white shadow-md">
                    <CheckCircle className="w-4 h-4 text-white fill-current" />
                  </div>
                )}
              </div>

              <div className="flex-1 pb-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-xl sm:text-2xl">{agent.name}</h1>
                  {agent.verified && (
                    <span className="bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Shield className="w-3 h-3" /> معتمد
                    </span>
                  )}
                  <span className="bg-accent/10 text-accent text-xs px-2.5 py-1 rounded-full">{agent.badge}</span>
                </div>
                <p className="text-muted-foreground text-sm">{agent.specialty}</p>
              </div>
            </div>

            {/* info grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 pb-6 border-b border-border">
              <div className="bg-primary/5 rounded-xl p-3 text-center">
                <Star className="w-5 h-5 text-accent fill-current mx-auto mb-1" />
                <div className="text-lg font-semibold text-primary">{agent.rating}</div>
                <div className="text-xs text-muted-foreground">التقييم</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-3 text-center">
                <Award className="w-5 h-5 text-accent mx-auto mb-1" />
                <div className="text-lg font-semibold text-primary">{agent.reviews}</div>
                <div className="text-xs text-muted-foreground">تقييم</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-3 text-center">
                <Building2 className="w-5 h-5 text-primary mx-auto mb-1" />
                <div className="text-lg font-semibold text-primary">{agent.properties}</div>
                <div className="text-xs text-muted-foreground">عقار</div>
              </div>
              <div className="bg-primary/5 rounded-xl p-3 text-center">
                <Clock className="w-5 h-5 text-primary mx-auto mb-1" />
                <div className="text-lg font-semibold text-primary">{agent.experience}</div>
                <div className="text-xs text-muted-foreground">خبرة</div>
              </div>
            </div>

            {/* bio */}
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-5">{agent.bio}</p>

            {/* languages */}
            <div className="flex flex-wrap gap-2 mb-6">
              {agent.languages.map((lang: string) => (
                <span key={lang} className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-sm rounded-lg border border-border">
                  <Languages className="w-3.5 h-3.5 text-muted-foreground" />
                  {lang}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              {agent.phone && (
                <>
                  <motion.a
                    href={`tel:${agent.phone}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-all shadow-sm min-h-[48px] text-sm font-medium"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    اتصل الآن
                  </motion.a>

                  <motion.a
                    href={`https://wa.me/966${agent.phone.substring(1)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#1fbb5b] text-white rounded-xl transition-all shadow-sm min-h-[48px] text-sm font-medium"
                  >
                    <MessageCircle className="w-4 h-4 flex-shrink-0" />
                    واتساب
                  </motion.a>
                </>
              )}

              {agent.email && (
                <motion.a
                  href={`mailto:${agent.email}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-secondary hover:bg-gray-100 text-foreground rounded-xl transition-all border border-border min-h-[48px] text-sm font-medium"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  إرسال بريد
                </motion.a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Agent's properties */}
        <div>
          <div className="flex items-center justify-between mb-5 sm:mb-6">
            <h2 className="text-lg sm:text-xl">عقارات {agent.name}</h2>
            <span className="text-sm text-muted-foreground">{agentProperties.length} عقار</span>
          </div>

          {agentProperties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {agentProperties.map(property => (
                <PropertyCardPremium key={property.id} {...property} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-12 text-center border border-border">
              <Building2 className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">لا توجد عقارات متاحة حالياً لهذا الوكيل</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
