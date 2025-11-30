export const MyFeatures = () => {
    return (
        // Flex Container
        <div class = "flex flex-row mt-10 ml-25">

            {/* What's Different */}
            <div class = "flex flex-col w-1/2 space-y-12">
                <h2 class = "max-w-md text-4xl font-bold text-left">What's different about Manage?</h2>
                <p class = "max-w-md text-left text-gray-400">Manage provides all the functionality your team needs, without the complexity. Our software is tailor-made for modern digital product teams.</p>
            </div>

            {/* Numbered List */}
            <div class = "flex flex-col w-1/2 max-w-md text-left space-y-5">

                {/* List Item 1 */}
                <div class = "flex flex-col space-y-5">
                    <h2 class = "font-bold text-lg">Track company-wide progress</h2>
                    <p class = "text-gray-400">See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way down to the smallest details. Never lose sight of the bigger picture. </p>
                </div>
                {/* List Item 2 */}
                <div class = "flex flex-col space-y-5">
                    <h2 class = "font-bold text-lg">Advanced built-in reports</h2>
                    <p class = "text-gray-400">See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way down to the smallest details. Never lose sight of the bigger picture. </p>
                </div>
                {/* List Item 3 */}
                <div class = "flex flex-col space-y-5 mb-20">
                    <h2 class = "font-bold text-lg">Everything you need in one place</h2>
                    <p class = "text-gray-400">See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way down to the smallest details. Never lose sight of the bigger picture. </p>
                </div>

            </div>
        </div>

    )
}