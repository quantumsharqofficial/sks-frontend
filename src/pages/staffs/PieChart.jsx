import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function PieChartWithCounts({
  totalSessions,
  rehabSessions,
  generalSessions,
}) {
  const COLORS = ["#22c55e", "#3b82f6"]; // green, blue

  const data = [
    { name: "Sessions Attended", value: generalSessions },
    { name: "TotalOverall Sessions", value: Number(totalSessions) },
  ];

  // Custom label renderer — shows count + %
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
    value,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={14}
        fontWeight="bold"
      >
        {`${value} (${(percent * 100).toFixed(0)}%)`}
      </text>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Counts Summary */}
      <div className="flex gap-8 my-4 text-center">
        <div>
          <h3 className="font-medium text-gray-600">Total Sessions</h3>
          <p className="text-2xl font-bold text-blue-600">{totalSessions}</p>
        </div>
        <div>
          <h3 className="font-medium text-gray-600">General Sessions</h3>
          <p className="text-2xl font-bold text-green-600">{generalSessions}</p>
        </div>
        {rehabSessions !== undefined && (
          <div>
            <h3 className="font-medium text-gray-600">Rehab Sessions</h3>
            <p className="text-2xl font-bold text-amber-600">{rehabSessions}</p>
          </div>
        )}
      </div>

      {/* Pie chart */}
      <div className="w-full flex justify-center">
        <ResponsiveContainer width={300} height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={0} // makes it a donut-style chart
              labelLine={false}
              label={renderCustomizedLabel}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value} sessions`, name]}
              contentStyle={{
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
