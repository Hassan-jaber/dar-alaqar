import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Home, Search } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-9xl font-bold text-primary/20 mb-4"
        >
          404
        </motion.div>

        <h1 className="text-3xl mb-4">الصفحة غير موجودة</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-all shadow-lg"
            >
              <Home className="w-5 h-5" />
              العودة للرئيسية
            </motion.button>
          </Link>

          <Link to="/properties">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-foreground rounded-xl transition-all shadow-lg border border-border"
            >
              <Search className="w-5 h-5" />
              تصفح العقارات
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
