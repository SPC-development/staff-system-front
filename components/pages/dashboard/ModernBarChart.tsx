'use client';

import { BarChart } from '@mui/x-charts/BarChart';
import { useState } from 'react';

interface ModernBarChartProps {
    title?: string;
    total?: number;
    series?: number[];
    labels?: string[];
    height?: number;
    color?: string;
}

const ModernBarChart = ({
    title = "210 projects",
    total = 210,
    series = [8, 10, 15, 7, 10, 11, 10, 9, 10, 12, 15, 13],
    labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    height = 300,
    color = '#34D399' // Tailwind emerald-400 color
}: ModernBarChartProps) => {
    const [selectedPeriod, setSelectedPeriod] = useState("This Year");

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-700">{title}</h2>
                <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="px-3 py-1 border border-gray-200 rounded-md text-sm text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                    <option value="This Year">This Year</option>
                    <option value="Last Year">Last Year</option>
                    <option value="All Time">All Time</option>
                </select>
            </div>

            <BarChart
                borderRadius={150}
                series={[
                    {
                        data: series,
                        label: 'projects',
                        color: color,
                        highlightScope: {
                            highlighted: 'item',
                            faded: 'global'
                        }
                    }
                ]}
                height={height}
                xAxis={[
                    {
                        data: labels,
                        scaleType: 'band',
                        tickLabelStyle: {
                            angle: 0,
                            textAnchor: 'middle',
                            fontSize: 12,
                            fill: '#6B7280'
                        }
                    }
                ]}
                yAxis={[
                    {
                        min: Math.min(...series) - 8,

                    }
                ]}
                margin={{ top: 20, bottom: 40, left: 40, right: 10 }}
                sx={{
                    '.MuiBarElement-root': {
                        borderRadius: '10px'
                    },
                    '.MuiChart-root': {
                        overflow: 'visible'
                    }
                }}
            />
        </div>
    );
};

export default ModernBarChart;



// هادا هو الكود الرسمي