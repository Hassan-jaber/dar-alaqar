import { Building2, Users, TrendingUp, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface Stat {
  icon: any;
  value: number;
  label: string;
  suffix: string;
}

const stats: Stat[] = [
  { icon: Building2, value: 15000, label: 'عقار متاح', suffix: '+' },
  { icon: Users, value: 50000, label: 'عميل راضٍ', suffix: '+' },
  { icon: TrendingUp, value: 8500, label: 'عملية بيع ناجحة', suffix: '+' },
  { icon: Award, value: 450, label: 'وكيل معتمد', suffix: '+' }
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count.toLocaleString('ar-SA')}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-primary to-primary/90 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-white mb-2 sm:mb-3">أرقام تتحدث عن نفسها</h2>
          <p className="text-white/80 text-sm sm:text-lg">نفخر بما حققناه من إنجازات في خدمة عملائنا</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 border border-white/20"
                >
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-accent" />
                </motion.div>
                <div className="text-2xl sm:text-3xl lg:text-4xl mb-1 sm:mb-2 font-medium">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/80 text-xs sm:text-sm lg:text-base">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
