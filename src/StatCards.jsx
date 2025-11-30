import { TrendingUp, TrendingDown, Heart} from "lucide-react"

export const StatCards = () => {
    return (
        <>
            <Card 
                title = "Gross Revenue"
                value = "$120,023.32"
                pillText = "2.5%"
                trend = "up"
                period = "From Jan 1st - May 31st"
            />
            <Card 
                title = "Avg Orders"
                value = "$120,023.32"
                pillText = "1.05%"
                trend = "down"
                period = "From Jan 1st - May 31st"
            />
            <Card 
                title = "Trailing Orders"
                value = "$120,023.32"
                pillText = "60.75%"
                trend = "up"
                period = "From Jan 1st - May 31st"
            />
        </>
    )
}

// formatting of each card
const Card = ({title, value, pillText, trend, period}) => {
    return(
        // card container
        <div class = "p-4 col-span-4 rounded border border-stone-300">
            
            {/* layout row */}
            <div class = "flex mb-2 items-start justify-between">
                
                {/* the content */}
                <div>
                    <h3 class = "text-sm text-stone-500 mb-2">{title}</h3>
                    <p class = "text-3xl font-semibold mb-5">{value}</p>
                    <p class = "text-sm text-stone-500">{period}</p>
                </div>

                {/* Trending Icons */}
                <span class = {`text-xs rounded inline-flex gap-1 items-center px-2 py-1 ${trend === "up" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {trend === "up" ? <TrendingUp /> : <TrendingDown />}
                    {pillText}
                </span>

            </div>
        </div>
    )
}