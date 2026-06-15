const AnalyticsCard = ({ analytics }) => {
  return (
    <div className="
      bg-slate-900
      border
      border-slate-800
      rounded-2xl
      p-6
    ">
      <h2 className="
        text-2xl
        font-bold
        mb-6
      ">
        URL Analytics
      </h2>

      <div className="space-y-4">
        <div>
          <p className="text-slate-400">
            Short Code
          </p>

          <p className="text-lg">
            {analytics.shortCode}
          </p>
        </div>

        <div>
          <p className="text-slate-400">
            Total Clicks
          </p>

          <p className="
            text-4xl
            font-bold
            text-blue-400
          ">
            {analytics.clickCount}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCard;