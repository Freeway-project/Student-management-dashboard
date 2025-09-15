'use client';

interface SimpleBarChartProps {
  data: Array<{
    label: string;
    value: number;
    color: string;
  }>;
}

export default function SimpleBarChart({ data }: SimpleBarChartProps) {
  const maxValue = Math.max(...data.map(item => item.value), 1);

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-center gap-4 h-32">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <div className="text-sm font-bold text-gray-700">{item.value}</div>
            <div
              className="w-12 rounded-t"
              style={{
                backgroundColor: item.color,
                height: `${Math.max((item.value / maxValue) * 100, 8)}px`
              }}
            />
            <div className="text-xs text-gray-600">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}