import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FilterSection {
  title: string;
  isOpen: boolean;
}

export function FilterSidebar() {
  const [sections, setSections] = useState<Record<string, boolean>>({
    price: true,
    type: true,
    rooms: true,
    city: true
  });

  const toggleSection = (key: string) => {
    setSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-border p-5">
      <h3 className="mb-6">تصفية النتائج</h3>

      <div className="space-y-5">
        <div>
          <button
            onClick={() => toggleSection('price')}
            className="flex items-center justify-between w-full mb-3"
          >
            <span>السعر</span>
            {sections.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {sections.price && (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="من"
                  className="flex-1 px-3 py-2 bg-input-background rounded-md border border-border"
                />
                <input
                  type="text"
                  placeholder="إلى"
                  className="flex-1 px-3 py-2 bg-input-background rounded-md border border-border"
                />
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-border pt-5">
          <button
            onClick={() => toggleSection('type')}
            className="flex items-center justify-between w-full mb-3"
          >
            <span>نوع العقار</span>
            {sections.type ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {sections.type && (
            <div className="space-y-2">
              {['شقة', 'فيلا', 'دوبلكس', 'أرض', 'عمارة'].map(type => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded accent-primary" />
                  <span className="text-sm">{type}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-border pt-5">
          <button
            onClick={() => toggleSection('rooms')}
            className="flex items-center justify-between w-full mb-3"
          >
            <span>عدد الغرف</span>
            {sections.rooms ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {sections.rooms && (
            <div className="flex flex-wrap gap-2">
              {['1', '2', '3', '4', '5+'].map(num => (
                <button
                  key={num}
                  className="px-4 py-2 bg-secondary hover:bg-primary hover:text-primary-foreground rounded-md transition-colors"
                >
                  {num}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-border pt-5">
          <button
            onClick={() => toggleSection('city')}
            className="flex items-center justify-between w-full mb-3"
          >
            <span>المدينة</span>
            {sections.city ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {sections.city && (
            <div className="space-y-2">
              {['الرياض', 'جدة', 'الدمام', 'مكة المكرمة', 'المدينة المنورة'].map(city => (
                <label key={city} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded accent-primary" />
                  <span className="text-sm">{city}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      <button className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-md transition-colors">
        تطبيق الفلاتر
      </button>
    </div>
  );
}
