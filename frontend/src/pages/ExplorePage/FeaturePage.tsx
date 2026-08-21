import React, { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { commonData } from "@/constants/commonData";

const FeaturePage: React.FC = () => {
  const { featureId } = useParams<{ featureId: string }>();

  // Find the label for the current featureId from commonData
  const featureLabel = useMemo(() => {
    for (const section of Object.values(commonData.header.dropdown)) {
      const found = section.items.find(item => item.slug === featureId);
      if (found) return found.label;
    }
    return null;
  }, [featureId]);

  if (!featureLabel) {
    return (
      <div className="min-h-screen flex flex-col bg-white font-sans">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center text-center p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Feature not found</h1>
          <p className="text-gray-500 mb-8">The page you are looking for does not exist.</p>
          <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-full font-bold">Go Home</Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 md:py-32">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 space-y-8">
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-600 font-semibold text-sm rounded-full">
                Khám phá
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                {featureLabel}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Nội dung giới thiệu chi tiết về {featureLabel.toLowerCase()}. Dữ liệu đang được cập nhật để mang lại trải nghiệm tốt nhất cho bạn.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link 
                  to="/registration" 
                  className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg text-center hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl active:scale-95"
                >
                  Bắt đầu miễn phí
                </Link>
                <button className="px-8 py-4 bg-white text-gray-800 border-2 border-gray-200 rounded-full font-bold text-lg hover:border-gray-300 hover:bg-gray-50 transition-colors">
                  Tìm hiểu thêm
                </button>
              </div>
            </div>
            
            <div className="w-full md:w-1/2">
              {/* Image Placeholder */}
              <div className="w-full aspect-[4/3] bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                <i className="fa-solid fa-image text-5xl mb-4 opacity-50"></i>
                <p className="font-medium">Hình ảnh minh họa cho {featureLabel}</p>
                <p className="text-sm opacity-60 mt-2">(Đang cập nhật)</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits/Details Section */}
        <section className="bg-stone-50 py-24 border-t border-gray-100">
          <div className="container mx-auto px-4 text-center max-w-4xl space-y-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Tại sao chọn {featureLabel}?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((num) => (
                <div key={num} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm text-left hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                    <i className="fa-solid fa-check text-xl"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Lợi ích {num}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Mô tả ngắn gọn về lợi ích {num} mà {featureLabel.toLowerCase()} mang lại cho người dùng.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FeaturePage;
