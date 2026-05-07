import { motion } from 'motion/react';
import { useState } from 'react';
import {
  Star, Phone, MessageCircle, Award, CheckCircle,
  Building2, Search, Filter, Clock, Languages
} from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { agents } from '../data/mockData';

const SPECIALTIES = ['الكل', 'الرياض', 'جدة', 'الدمام', 'مكة المكرمة', 'الطائف', 'أبها'];

export function Agents() {
  const [search, setSearch] = useState('');
  const [activeCity, setActiveCity] = useState('الكل');

  const filtered = agents.filter(a => {
    const matchSearch =
      a.name.includes(search) ||
      a.specialty.includes(search) ||
      search === '';
    const matchCity =
      activeCity === 'الكل' || a.specialty.includes(activeCity);
    return matchSearch && matchCity;
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero banner ── */}
      <div className="relative bg-gradient-to-bl from-primary via-primary to-primary/90 text-white overflow-hidden">
        {/* decorative circles */}
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/5 rounded-full" />
        <div className="absolute -bottom-20 -left-10 w-80 h-80 bg-accent/10 rounded-full" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-4 text-sm">
              <Award className="w-4 h-4 text-accent" />
              <span>وكلاء معتمدون من هيئة العقار</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white mb-3 sm:mb-4 leading-tight">
              تواصل مع أفضل الوكلاء
            </h1>
            <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              فريق من الخبراء العقاريين المعتمدين جاهزون لمساعدتك في إيجاد عقارك المثالي
            </p>

            {/* stats row */}
            <div className="mt-8 flex flex-wrap justify-center gap-6 sm:gap-12">
              {[
                { value: `${agents.length}+`, label: 'وكيل معتمد' },
                { value: '500+', label: 'صفقة ناجحة' },
                { value: '98%', label: 'رضا العملاء' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-accent">{s.value}</div>
                  <div className="text-white/75 text-xs sm:text-sm mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Filters bar ── */}
      <div className="sticky top-16 sm:top-20 z-30 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">

            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="ابحث باسم الوكيل أو التخصص..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pr-9 pl-4 py-2.5 bg-gray-50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
              />
            </div>

            {/* City chips */}
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {SPECIALTIES.map(city => (
                <button
                  key={city}
                  onClick={() => setActiveCity(city)}
                  className={`flex-shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm transition-all border ${
                    activeCity === city
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-white text-foreground border-border hover:border-primary hover:text-primary'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">

        {/* result count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground text-sm">
            عرض <span className="text-foreground font-medium">{filtered.length}</span> من {agents.length} وكيل
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">لا توجد نتائج مطابقة</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filtered.map((agent, index) => (
              <AgentCard key={agent.id} agent={agent} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* ── CTA strip ── */}
      <div className="bg-gradient-to-r from-primary to-primary/90 py-12 sm:py-14 mt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-white text-2xl sm:text-3xl mb-3">هل أنت وكيل عقاري محترف؟</h2>
          <p className="text-white/85 mb-7 text-sm sm:text-base max-w-xl mx-auto">
            انضم إلى شبكة دار العقار وابدأ في الوصول إلى آلاف العملاء في جميع أنحاء المملكة
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-primary hover:bg-gray-50 rounded-xl shadow-lg font-medium transition-all text-sm sm:text-base"
              >
                سجّل كوكيل
              </motion.button>
            </Link>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto px-8 py-3.5 border-2 border-white text-white hover:bg-white hover:text-primary rounded-xl transition-all text-sm sm:text-base"
              >
                تواصل معنا
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Agent Card – clean button layout
───────────────────────────────────────── */
function AgentCard({ agent, index }: { agent: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.42) }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-border flex flex-col"
    >
      {/* ── Photo container — fixed height, clips overflow ── */}
      <div className="relative h-52 sm:h-56 overflow-hidden flex-shrink-0 bg-gray-100">
        <ImageWithFallback
          src={agent.image}
          alt={agent.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
          style={{
            objectPosition: agent.objectPosition || 'center top',
            transform: `scale(${agent.objectScale || '1.1'})`,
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

        {/* specialty badge */}
        <div className="absolute top-3 left-3 bg-accent/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs shadow-md z-10">
          {agent.badge}
        </div>

        {/* name overlay */}
        <div className="absolute bottom-0 right-0 left-0 px-4 pb-3 pt-8 z-10">
          <h3 className="text-white text-base sm:text-lg leading-tight mb-0.5 drop-shadow">{agent.name}</h3>
          <p className="text-white/80 text-xs leading-snug line-clamp-1 drop-shadow">{agent.specialty}</p>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">

        {/* rating row */}
        <div className="flex items-center justify-center gap-1.5 mb-4 pb-4 border-b border-border">
          {[1,2,3,4,5].map(i => (
            <Star
              key={i}
              className={`w-4 h-4 ${i <= Math.round(agent.rating) ? 'text-accent fill-current' : 'text-gray-200 fill-current'}`}
            />
          ))}
          <span className="text-sm font-medium mr-1">{agent.rating}</span>
          <span className="text-xs text-muted-foreground">({agent.reviews})</span>
        </div>

        {/* stats chips */}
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

        {/* meta row */}
        <div className="flex items-center gap-3 mb-5 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{agent.experience} خبرة</span>
          </div>
          <div className="flex items-center gap-1">
            <Languages className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{agent.languages.join(' · ')}</span>
          </div>
        </div>

        {/* ── Buttons — fixed layout ── */}
        <div className="mt-auto flex flex-col gap-3">

          {/* Primary: full width */}
          <Link to={`/agent/${agent.id}`} className="block">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="
                w-full
                bg-primary hover:bg-primary/90
                text-primary-foreground
                px-4 py-3
                rounded-xl
                text-sm font-medium
                transition-all
                shadow-sm hover:shadow-md
                min-h-[46px]
              "
            >
              عرض الملف الشخصي
            </motion.button>
          </Link>

          {/* Secondary row: 50 / 50 with clear gap */}
          {agent.phone && (
            <div className="grid grid-cols-2 gap-3">
              <motion.a
                href={`https://wa.me/966${agent.phone.substring(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="
                  flex items-center justify-center gap-1.5
                  bg-[#25D366] hover:bg-[#1fbb5b]
                  text-white
                  px-3 py-2.5
                  rounded-xl
                  text-xs sm:text-sm font-medium
                  transition-all shadow-sm
                  min-h-[42px]
                "
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                <span>واتساب</span>
              </motion.a>

              <motion.a
                href={`tel:${agent.phone}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="
                  flex items-center justify-center gap-1.5
                  bg-gray-100 hover:bg-gray-200
                  text-foreground
                  px-3 py-2.5
                  rounded-xl
                  text-xs sm:text-sm font-medium
                  border border-border
                  transition-all shadow-sm
                  min-h-[42px]
                "
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>اتصل</span>
              </motion.a>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
