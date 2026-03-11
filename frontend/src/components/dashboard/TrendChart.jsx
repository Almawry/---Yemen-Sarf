import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const mockHistoryData = {
  sanaa: {
    usd: [
      { date: '01/03', value: 525 },
      { date: '02/03', value: 528 },
      { date: '03/03', value: 530 },
      { date: '04/03', value: 532 },
      { date: '05/03', value: 535 },
      { date: '06/03', value: 533 },
      { date: '07/03', value: 535 },
    ],
    sar: [
      { date: '01/03', value: 138 },
      { date: '02/03', value: 139 },
      { date: '03/03', value: 140 },
      { date: '04/03', value: 141 },
      { date: '05/03', value: 140 },
      { date: '06/03', value: 141 },
      { date: '07/03', value: 142 },
    ],
  },
  aden: {
    usd: [
      { date: '01/03', value: 1520 },
      { date: '02/03', value: 1525 },
      { date: '03/03', value: 1530 },
      { date: '04/03', value: 1535 },
      { date: '05/03', value: 1540 },
      { date: '06/03', value: 1535 },
      { date: '07/03', value: 1545 },
    ],
    sar: [
      { date: '01/03', value: 400 },
      { date: '02/03', value: 402 },
      { date: '03/03', value: 405 },
      { date: '04/03', value: 408 },
      { date: '05/03', value: 410 },
      { date: '06/03', value: 408 },
      { date: '07/03', value: 410 },
    ],
  },
}

export function TrendChart({ market = 'sanaa', currency = 'usd', className }) {
  const data = mockHistoryData[market]?.[currency] || []
  
  const colors = {
    sanaa: {
      usd: { stroke: '#10b981', fill: '#10b981' },
      sar: { stroke: '#3b82f6', fill: '#3b82f6' },
    },
    aden: {
      usd: { stroke: '#f59e0b', fill: '#f59e0b' },
      sar: { stroke: '#8b5cf6', fill: '#8b5cf6' },
    },
  }
  
  const color = colors[market]?.[currency] || colors.sanaa.usd

  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">
          {currency === 'usd' ? 'الدولار' : 'الريال السعودي'} - {market === 'sanaa' ? 'صنعاء' : 'عدن'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id={`gradient-${market}-${currency}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color.stroke} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={color.stroke} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#94a3b8' }}
              />
              <YAxis 
                hide 
                domain={['dataMin - 10', 'dataMax + 10']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
                labelStyle={{ color: '#64748b', fontSize: '12px' }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={color.stroke}
                strokeWidth={2}
                fill={`url(#gradient-${market}-${currency})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
