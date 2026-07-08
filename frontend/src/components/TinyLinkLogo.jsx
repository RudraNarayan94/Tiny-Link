import { Link2 } from "lucide-react";

const TinyLinkLogo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="
        relative
        flex
        items-center
        justify-center
        w-12
        h-12
        rounded-xl
        bg-gradient-to-br
        from-primary-500
        to-primary-700
        shadow-lg
        shadow-primary-500/30
      ">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <Link2 size={24} className="text-white" />
      </div>
      <span className="text-3xl font-bold text-gray-900">TinyLink</span>
      <style>{`
        .bg-grid-pattern {
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
          background-size: 10px 10px;
        }
      `}</style>
    </div>
  );
};

export default TinyLinkLogo;