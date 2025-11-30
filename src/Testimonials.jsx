export const MyTestimonials = () => {
    return (
        <div class = "text-center">
            <h2 class = "text-center font-bold text-4xl">
                What's Different about Manage?
            </h2>

            {/* Testimonials Container */}
            <div class = "flex flex-row mt-24 space-x-6 p-13">
                {/* Testimonials #1 */}
                <div class = "flex flex-col items-center rounded-lg bg-gray-100 w-1/4 p-6 space-y-6">
                    <img src = "images/avatar-anisha.png" class = "w-18 -mt-14"></img>
                    <h5 class = "text-lg font-bold">Anisha Li</h5>
                    <p class = "text-sm text-gray-600">"Manage has supercharged our team's worflow. The ability to maintani visibility on larger milestones at all times keeps everyone motivated.</p>
                </div>
                {/* Testimonials #2 */}
                <div class = "flex flex-col items-center rounded-lg bg-gray-100 w-1/4 p-6 space-y-6">
                    <img src = "images/avatar-ali.png" class = "w-18 -mt-14"></img>
                    <h5 class = "text-lg font-bold">Ali Bravo</h5>
                    <p class = "text-sm text-gray-600">"We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.</p>
                </div>
                {/* Testimonials #3 */}
                <div class = "flex flex-col items-center rounded-lg bg-gray-100 w-1/4 p-6 space-y-6">
                    <img src = "images/avatar-richard.png" class = "w-18 -mt-14"></img>
                    <h5 class = "text-lg font-bold">Richard Watts</h5>
                    <p class = "text-sm text-gray-600">"Manage has supercharged our team's worflow. The ability to maintani visibility on larger milestones at all times keeps everyone motivated.</p>
                </div>
                {/* Testimonials #4 */}
                <div class = "flex flex-col items-center rounded-lg bg-gray-100 w-1/4 p-6 space-y-6">
                    <img src = "images/avatar-shanai.png" class = "w-18 -mt-14"></img>
                    <h5 class = "text-lg font-bold">Shanai Smith</h5>
                    <p class = "text-sm text-gray-600">"Manage has supercharged our team's worflow. The ability to maintani visibility on larger milestones at all times keeps everyone motivated.</p>
                </div>
            </div>

            {/* Button */}
            <div class = "flex mt-10 mb-20 justify-center">
                <a href = "#" class = "bg-purple-700 text-white rounded-md p-4 hover:bg-purple-900">Get Started</a>
            </div>

        </div>
    )
}
