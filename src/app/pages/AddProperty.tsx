import { useState } from 'react';
import { motion } from 'motion/react';
import { Upload, MapPin, DollarSign, Home, Bed, Bath, Image } from 'lucide-react';

export function AddProperty() {
  const [formData, setFormData] = useState({
    title: '',
    type: '',
    propertyType: '',
    price: '',
    city: '',
    district: '',
    area: '',
    bedrooms: '',
    bathrooms: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Property submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="mb-2">إضافة عقار جديد</h1>
          <p className="text-muted-foreground">املأ البيانات التالية لإضافة عقارك</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h3 className="mb-4">المعلومات الأساسية</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm">عنوان العقار</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="مثال: شقة فاخرة في حي الملقا"
                    className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm">نوع الإعلان</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  >
                    <option value="">اختر نوع الإعلان</option>
                    <option value="للبيع">للبيع</option>
                    <option value="للإيجار">للإيجار</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 text-sm">نوع العقار</label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  >
                    <option value="">اختر نوع العقار</option>
                    <option value="شقة">شقة</option>
                    <option value="فيلا">فيلا</option>
                    <option value="دوبلكس">دوبلكس</option>
                    <option value="أرض">أرض</option>
                    <option value="عمارة">عمارة</option>
                    <option value="قصر">قصر</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 text-sm">السعر (ريال)</label>
                  <div className="relative">
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="1,000,000"
                      className="w-full px-4 py-3 pr-12 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                    <DollarSign className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4">الموقع</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm">المدينة</label>
                  <div className="relative">
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 pr-12 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    >
                      <option value="">اختر المدينة</option>
                      <option value="الرياض">الرياض</option>
                      <option value="جدة">جدة</option>
                      <option value="الدمام">الدمام</option>
                      <option value="مكة المكرمة">مكة المكرمة</option>
                      <option value="المدينة المنورة">المدينة المنورة</option>
                    </select>
                    <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">الحي</label>
                  <input
                    type="text"
                    name="district"
                    value={formData.district}
                    onChange={handleChange}
                    placeholder="مثال: الملقا"
                    className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4">التفاصيل</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block mb-2 text-sm">المساحة (م²)</label>
                  <div className="relative">
                    <input
                      type="number"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="180"
                      className="w-full px-4 py-3 pr-12 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                    <Home className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">عدد الغرف</label>
                  <div className="relative">
                    <input
                      type="number"
                      name="bedrooms"
                      value={formData.bedrooms}
                      onChange={handleChange}
                      placeholder="3"
                      className="w-full px-4 py-3 pr-12 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                    <Bed className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm">عدد الحمامات</label>
                  <div className="relative">
                    <input
                      type="number"
                      name="bathrooms"
                      value={formData.bathrooms}
                      onChange={handleChange}
                      placeholder="2"
                      className="w-full px-4 py-3 pr-12 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                    <Bath className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block mb-2 text-sm">الوصف</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                placeholder="اكتب وصفاً تفصيلياً للعقار..."
                className="w-full px-4 py-3 bg-gray-50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                required
              ></textarea>
            </div>

            <div>
              <label className="block mb-4 text-sm">صور العقار</label>
              <div className="border-2 border-dashed border-border rounded-xl p-6 sm:p-12 text-center hover:border-primary transition-colors cursor-pointer">
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-2">اسحب الصور هنا أو انقر للاختيار</p>
                <p className="text-sm text-muted-foreground">PNG, JPG حتى 10MB</p>
                <input type="file" multiple accept="image/*" className="hidden" />
              </div>
            </div>

            <div className="flex gap-4">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground py-4 rounded-xl transition-all shadow-lg"
              >
                نشر العقار
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-secondary hover:bg-gray-100 text-foreground rounded-xl transition-all border border-border"
              >
                إلغاء
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
