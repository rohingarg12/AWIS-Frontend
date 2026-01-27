import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { country: 'Canada', count: 45 },
  { country: 'USA', count: 38 },
  { country: 'UK', count: 32 },
  { country: 'Australia', count: 28 },
  { country: 'Germany', count: 22 },
]

export default function CountryDistributionChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="country" type="category" />
        <Tooltip />
        <Bar dataKey="count" fill="#10b981" />
      </BarChart>
    </ResponsiveContainer>
  )
}
