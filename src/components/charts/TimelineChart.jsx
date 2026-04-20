import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TOOLTIP_STYLE } from '../../theme';

// Generate mock timeline data
function generateMockTimeline() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let cumulative = 0;
  return months.map(m => {
    const added = Math.floor(Math.random() * 120) + 30;
    cumulative += added;
    return { month: m, added, total: cumulative };
  });
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={TOOLTIP_STYLE}>
      <p className="font-semibold">{label}</p>
      <p className="text-sm opacity-80">Added: {payload[0]?.value}</p>
      {payload[1] && <p className="text-sm opacity-80">Total: {payload[1]?.value}</p>}
    </div>
  );
};

export default function TimelineChart() {
  const data = generateMockTimeline();

  return (
    <div className="rounded-xl border border-surface-border bg-white p-5">
      <h3 className="text-sm font-semibold text-slate-700 mb-3">Tiles Added Over Time</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="timelineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} />
          <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="added"
            stroke="#F97316"
            strokeWidth={2}
            fill="url(#timelineGrad)"
            animationDuration={1200}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
