import { GraduationCap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-slate-900 text-slate-400">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo and Name */}
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            <span className="font-medium text-slate-200">Chi-Jung Sui</span>
          </div>

          {/* Copyright */}
          <p className="text-sm">
            © {currentYear} Chi-Jung Sui. All rights reserved.
          </p>

          {/* University */}
          <p className="text-sm">
            University of Taipei (臺北市立大學)
          </p>
        </div>
      </div>
    </footer>
  );
}
