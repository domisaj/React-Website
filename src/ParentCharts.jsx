import { MyAreaChart } from "./AreaChart"
import { MyBarChart } from "./Barchart"
import { MyLineChart } from "./LineChart"

export const Dashboard = () => {
    return (
        // Charts
        <div class = "grid grid-cols-3 mt-15 mb-15 gap-3 place-items-center">

            {/* Chart 1 */}
            <div>
                <h3 class = "text-xl mb-5 text-center">Area Chart</h3>
                <MyAreaChart />
            </div>

            {/* Chart 2 */}
            <div>
                <h3 class = "text-xl mb-5 text-center">Bar Chart</h3>
                <MyBarChart />
            </div>

            {/* Chart 3 */}
            <div>
                <h3 class = "text-xl mb-5 text-center">Line Chart</h3>
                <MyLineChart />
            </div>

        </div>
    )
}