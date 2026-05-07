import { Star, Phone, MessageCircle, Award, CheckCircle, Building2, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { agents } from '../data/mockData';

// Show only top 4 agents on the home page
const featuredAgents = agents.slice(0, 4);

export function AgentsSection() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 sm:mb-10 gap-4"
        >
          <div>
            <h2 className="mb-1 sm:mb-2">وكلاء عقاريون معتمدون</h2>
            <p className="text-muted-foreground text-sm sm:text-base">تواصل مع خبراء العقارات المحترفين</p>
          </div>
          <Link to="/agents" className="flex-shrink-0">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-primary text-primary-foreground rounded-xl shadow-md hover:shadow-lg transition-all text-sm sm:text-base"
            >
              عرض جميع الوكلاء
            </motion.button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {featuredAgents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-border flex flex-col"
            >
              {/* ── Photo container — fixed height, clips overflow ── */}
              <div className="relative h-52 sm:h-56 overflow-hidden flex-shrink-0 bg-gray-100">
                <ImageWithFallback
                  src={agent.image}
                  alt={agent.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{
                    objectPosition: (agent as any).objectPosition || 'center top',
                    transform: `scale(${(agent as any).objectScale || '1.1'})`,
                    transformOrigin: 'center top',
                  }}
                />
                {/* dark gradient for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                {/* verified badge */}
                {agent.verified && (
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-md z-10">
                    <CheckCircle className="w-3.5 h-3.5 text-primary fill-current" />
                    <span className="text-xs font-medium">معتمد</span>
                  </div>
                )}

                {/* badge */}
                <div className="absolute top-3 left-3 bg-accent/90 text-white px-2.5 py-1 rounded-lg text-xs shadow-md z-10">
                  {agent.badge}
                </div>

                {/* name + specialty overlay */}
                <div className="absolute bottom-0 right-0 left-0 px-4 pb-3 pt-8 z-10">
                  <h3 className="text-white text-base leading-tight mb-0.5 drop-shadow">{agent.name}</h3>
                  <p className="text-white/80 text-xs line-clamp-1 drop-shadow">{agent.specialty}</p>
                </div>
              </div>

              {/* ── Body ── */}
              <div className="p-4 sm:p-5 flex flex-col flex-1">

                {/* Rating */}
                <div className="flex items-center justify-center gap-1.5 mb-4 pb-4 border-b border-border">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i <= Math.round(agent.rating) ? 'text-accent fill-current' : 'text-gray-200 fill-current'}`} />
                  ))}
                  <span className="text-sm font-medium mr-1">{agent.rating}</span>
                  <span className="text-xs text-muted-foreground">({agent.reviews})</span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2.5 mb-4">
                  <div className="flex flex-col items-center gap-1 p-2.5 bg-primary/5 rounded-xl border border-primary/10">
                    <Building2 className="w-4 h-4 text-primary" />
                    <span className="text-base font-semibold text-primary leading-none">{agent.properties}</span>
                    <span className="text-[11px] text-muted-foreground">عقار</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2.5 bg-accent/5 rounded-xl border border-accent/10">
                    <Award className="w-4 h-4 text-accent" />
                    <span className="text-base font-semibold text-accent leading-none">{agent.reviews}</span>
                    <span className="text-[11px] text-muted-foreground">تقييم</span>
                  </div>
                </div>

                {/* Experience */}
                <div className="flex items-center gap-1.5 mb-5 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{agent.experience} خبرة</span>
                </div>

                {/* ── Buttons ── */}
                <div className="mt-auto flex flex-col gap-3">
                  {/* Primary full-width */}
                  <Link to={`/agent/${agent.id}`} className="block">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-3 rounded-xl text-sm font-medium transition-all shadow-sm hover:shadow-md min-h-[46px]"
                    >
                      عرض الملف الشخصي
                    </motion.button>
                  </Link>

                  {/* Secondary row – equal halves with gap */}
                  {agent.phone && (
                    <div className="grid grid-cols-2 gap-3">
                      <motion.a
                        href={`https://wa.me/966${agent.phone.substring(1)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1fbb5b] text-white px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all shadow-sm min-h-[42px]"
                      >
                        <MessageCircle className="w-4 h-4 flex-shrink-0" />
                        <span>واتساب</span>
                      </motion.a>

                      <motion.a
                        href={`tel:${agent.phone}`}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center justify-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-foreground border border-border px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all shadow-sm min-h-[42px]"
                      >
                        <Phone className="w-4 h-4 flex-shrink-0" />
                        <span>اتصل</span>
                      </motion.a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
