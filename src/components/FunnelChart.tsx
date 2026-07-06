import { Funnel, FunnelChart, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { funnelData } from "../data/mockData";

export function FunnelChartComponent() {
  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { name: string; value: number; payload: { percentage: number } }[] }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white px-4 py-3 rounded-lg shadow-lg border border-gray-100">
          <p className="font-medium text-gray-900">{data.name}</p>
          <p className="text-sm text-gray-600">数量: {data.value} 个</p>
          <p className="text-sm text-gray-600">转化率: {data.payload.percentage}%</p>
        </div>
      );
    }
    return null;
  };

  const colors = ["#10B981", "#34D399", "#6EE7B7", "#A7F3D0", "#D1FAE5"];

  const renderLabel = (props: { name?: string; payload?: { percentage: number } }) => {
    if (props.name && props.payload) {
      return `${props.name} ${props.payload.percentage}%`;
    }
    return "";
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">招商项目漏斗</h3>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <FunnelChart>
            <Tooltip content={<CustomTooltip />} />
            <Funnel
              dataKey="value"
              data={funnelData}
              stroke="#fff"
              strokeWidth={2}
              label={renderLabel}
              animationBegin={0}
              animationDuration={1500}
            >
              {funnelData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index]} />
              ))}
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex flex-wrap gap-4 justify-center">
        {funnelData.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[index] }}></div>
            <span className="text-sm text-gray-600">{item.name}: {item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}