export const MyHeader = () => {
    return (
        <div class = "container flex flex-col-reverse md:flex-row px-6 mx-auto mt-10 md:space-y-0">
        
            {/* Left Section of Header */}
            <div class = "flex flex-col md:w-1/2 mb-32">

                <h1 class = "text-5xl font-bold text-left mt-20 mr-10">
                    Bring everyone together to build better products
                </h1>

                <p class = "max-w-sm text-left mt-10">
                    Manage makes it simple for software teams to plan day-to-day tasks while keeping the larger team goals in view.
                </p>

                {/* Email and Button Container - Same Line */}
                <div class = "flex items-center">
                    <input type = "text" 
                        placeholder = "Enter your email" 
                        class = "w-70 mt-10 ml-0 border border-gray-300 bg-white rounded-md p-2 placeholder:text-gray-500 m-2 outline-focus-ring focus-visible:outline-3">         
                    </input>

                    <a 
                        href = "#" 
                        class = "w-15 mt-10 p-2 bg-purple-700 hover:bg-purple-900 text-white rounded-xl text-center">
                        Start
                    </a>

                </div>
            </div>
        
            {/* Right Section of Header */}
            <div class = "md:w-1/2 mt-10">
                <img src = "images/illustration-intro.svg"></img>
            </div>

        </div>
    )
}