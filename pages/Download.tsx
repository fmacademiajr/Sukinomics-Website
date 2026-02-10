import React from 'react';
import { Smartphone, Share, PlusSquare, ArrowDownCircle } from 'lucide-react';

const Download: React.FC = () => {
  return (
    <div className="pt-20 pb-24 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-tara-dark mb-6">
          Get the <span className="text-tara-primary">Sukinomics</span> App
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          No download required from app stores. Sukinomics is a Progressive Web App (PWA) that works offline and saves space on your phone.
        </p>

        <div className="grid md:grid-cols-2 gap-8 text-left max-w-3xl mx-auto">
          {/* iOS Instructions */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">🍎</span> For iPhone (iOS)
            </h3>
            <ol className="space-y-4 text-gray-600">
              <li className="flex gap-3">
                <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-gray-500 shrink-0">1</div>
                <div>Open <strong>sukinomics.ph</strong> in Safari</div>
              </li>
              <li className="flex gap-3">
                <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-gray-500 shrink-0">2</div>
                <div className="flex items-center gap-2 flex-wrap">
                  Tap the <Share className="w-4 h-4 inline" /> <strong>Share</strong> button
                </div>
              </li>
              <li className="flex gap-3">
                <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-gray-500 shrink-0">3</div>
                <div className="flex items-center gap-2 flex-wrap">
                  Scroll down and tap <PlusSquare className="w-4 h-4 inline" /> <strong>Add to Home Screen</strong>
                </div>
              </li>
            </ol>
          </div>

          {/* Android Instructions */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-2xl">🤖</span> For Android
            </h3>
            <ol className="space-y-4 text-gray-600">
              <li className="flex gap-3">
                <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-gray-500 shrink-0">1</div>
                <div>Open <strong>sukinomics.ph</strong> in Chrome</div>
              </li>
              <li className="flex gap-3">
                <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-gray-500 shrink-0">2</div>
                <div>Tap the <strong>three dots</strong> menu icon</div>
              </li>
              <li className="flex gap-3">
                <div className="bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center font-bold text-gray-500 shrink-0">3</div>
                <div className="flex items-center gap-2 flex-wrap">
                  Select <ArrowDownCircle className="w-4 h-4 inline" /> <strong>Install App</strong> or <strong>Add to Home screen</strong>
                </div>
              </li>
            </ol>
          </div>
        </div>

        <div className="mt-16 p-8 bg-tara-light rounded-3xl max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <Smartphone className="w-24 h-24 text-tara-primary" />
            </div>
            <div className="text-left">
              <h4 className="text-xl font-bold text-tara-dark mb-2">Already have an account?</h4>
              <p className="text-gray-600 mb-4">Log in to check your points and rewards.</p>
              <button className="bg-tara-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-teal-800 transition-colors">
                Launch Web App
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Download;