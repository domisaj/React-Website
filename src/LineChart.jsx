import { LineChart, Line, YAxis, XAxis, CartesianGrid, Tooltip, Legend } from "recharts"
import Papa from "papaparse"

// CSV DATA
const readCSV = () => {
  Papa.parse('/data/LOS_DATA_INTAKE.csv', {
    header: true,
    skipEmptyLines: true
  })
}

// Data
const salesData = [
  {
    name: 'Jan',
    revenue: 4000,
    profit: 2400,
  },
  {
    name: 'Feb',
    revenue: 3000,
    profit: 2210,
  },
  {
    name: 'Mar',
    revenue: 2000,
    profit: 2290,
  },
  {
    name: 'Apr',
    revenue: 2780,
    profit: 2000,
  },
  {
    name: 'May',
    revenue: 1890,
    profit: 2181,
  },
  {
    name: 'Jun',
    revenue: 2390,
    profit: 2500,
  },
]

// Chart
export const MyLineChart = () => {
    return (
        <LineChart width = {300} height = {300} data = {salesData}>
            <Line dataKey = "revenue" stroke = "pink" />
            <Line dataKey = "profit" stroke = "red" />
            <YAxis />
            <XAxis dataKey = "name" />
            <CartesianGrid strokeDasharray= "5 5"/>
            <Tooltip />
            <Legend />
        </LineChart>
    )
}