import React from "react";
import { FileText } from "lucide-react";

const ContentPage = ({ title, description }) => {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-gray-600 mb-8">{description}</p>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="text-gray-400" size={24} />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Halaman {title}
            </h3>
            <p className="text-gray-500">
              Konten untuk halaman {title} akan ditampilkan di sini.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentPage;
