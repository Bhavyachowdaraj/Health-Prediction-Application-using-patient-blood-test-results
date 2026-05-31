import { Activity, Heart, Stethoscope } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800 leading-none">HealthPredict</h1>
              <p className="text-xs text-slate-500 leading-none mt-0.5">AI-Powered Patient Health Analysis</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span className="hidden sm:flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-400" />
              Blood Test Analytics
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-teal-500" />
              AI Health Insights
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
