import { AreaChart, Area, YAxis, XAxis, CartesianGrid, Tooltip, Legend } from "recharts"

// Data
const productSales = [
  {
    name: 'Jan',
    product1: 4000,
    product2: 2400,
  },
  {
    name: 'Feb',
    product1: 3000,
    product2: 2210,
  },
  {
    name: 'Mar',
    product1: 2000,
    product2: 2290,
  },
  {
    name: 'Apr',
    product1: 2780,
    product2: 2000,
  },
  {
    name: 'May',
    product1: 1890,
    product2: 2181,
  },
  {
    name: 'Jun',
    product1: 2390,
    product2: 2500,
  },
]

// Chart
export const MyAreaChart = () => {
    return (
        <AreaChart width = {300} height = {300} data = {productSales}>
          <Area type="monotone" dataKey="product1" fill = "purple" stroke = "purple" />
          <Area type="monotone" dataKey="product2" fill = "blue" stroke = "blue" />
          <YAxis />
          <XAxis dataKey = "name" />
          <CartesianGrid strokeDasharray= "5 5"/>
          <Tooltip />
          <Legend />
        </AreaChart>
    )
}