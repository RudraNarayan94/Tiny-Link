
export function FeatureCard({ icon: Icon, title, description, badge = null }) {
  return (
    <div className="card text-center hover:shadow-md transition-shadow">
      <div className="mb-4 flex justify-center">
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-slate-600 text-sm">{description}</p>
      {badge && (
        <span className="inline-block mt-4 px-3 py-1 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
          {badge}
        </span>
      )}
    </div>
  );
}