import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const data = [
  { status: 'Draft', count: 12 },
  { status: 'Submitted', count: 28 },
  { status: 'In Review', count: 15 },
  { status: 'Accepted', count: 42 },
  { status: 'Rejected', count: 8 },
]

export default function ApplicationStatusChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="status" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  )
}
