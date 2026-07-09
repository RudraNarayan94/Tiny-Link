export function AnalyticsIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <svg width="100%" height="100%" viewBox="0 0 300 400" className="max-w-xs">
        {/* Background circle */}
        <circle cx="150" cy="200" r="120" fill="#f3f4f6" opacity="0.5" />

        {/* Bar chart */}
        <g transform="translate(80, 150)">
          {/* Bar 1 */}
          <rect x="0" y="100" width="20" height="80" fill="#6366f1" rx="4" />
          {/* Bar 2 */}
          <rect x="30" y="50" width="20" height="130" fill="#8b5cf6" rx="4" />
          {/* Bar 3 */}
          <rect x="60" y="80" width="20" height="100" fill="#a855f7" rx="4" />
          {/* Bar 4 */}
          <rect x="90" y="40" width="20" height="140" fill="#d946ef" rx="4" />
        </g>

        {/* Trend line */}
        <polyline
          points="50,280 90,250 130,220 170,190 210,160 250,140"
          stroke="#6366f1"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Data points */}
        {[50, 90, 130, 170, 210, 250].map((x, i) => (
          <circle key={i} cx={x} cy={280 - i * 30} r="4" fill="#6366f1" />
        ))}

        {/* Icons/labels */}
        <text x="150" y="380" fontSize="14" fontWeight="600" textAnchor="middle" fill="#1f2937">
          Real-time analytics
        </text>
      </svg>
    </div>
  );
}