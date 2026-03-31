import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 w-full py-12 px-8 border-t border-surface-container-low">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        <div className="flex flex-col space-y-2 items-center md:items-start">
          <div className="font-headline font-bold text-teal-800 text-2xl">32 Intact Dental</div>
          <p className="text-slate-500 dark:text-slate-400 text-sm tracking-wide font-body">© 2024 Intact Dental Clinic. All rights reserved.</p>
        </div>
        <div className="flex space-x-8">
          <a className="text-slate-500 dark:text-slate-400 hover:text-teal-600 font-medium transition-colors text-sm uppercase tracking-widest font-label" href="#">Privacy Policy</a>
          <a className="text-slate-500 dark:text-slate-400 hover:text-teal-600 font-medium transition-colors text-sm uppercase tracking-widest font-label" href="#">Terms of Service</a>
          <a className="text-slate-500 dark:text-slate-400 hover:text-teal-600 font-medium transition-colors text-sm uppercase tracking-widest font-label" href="#">Patient Portal</a>
        </div>
        <div className="flex space-x-4">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm hover:shadow-md transition-all cursor-pointer">
            <span className="material-symbols-outlined text-xl">share</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm hover:shadow-md transition-all cursor-pointer">
            <span className="material-symbols-outlined text-xl">camera</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm hover:shadow-md transition-all cursor-pointer">
            <span className="material-symbols-outlined text-xl">pin_drop</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
