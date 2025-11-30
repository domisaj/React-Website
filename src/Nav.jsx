export const MyNavBar = () => {
    return (
        <nav class = "w-full pl-13">
            <div class = "w-full">
                
                {/* Unordered List Nav Bar */}
                <ul class="font-medium flex p-10 flex-row space-x-8 rtl:space-x-reverse">
                    <li>
                        <a href = "#" class = "py-2 px-3 hover:text-purple-400">Home</a>
                    </li>
                    <li>
                        <a href = "#" class = "py-2 px-3 hover:text-purple-400">About</a>
                    </li>
                    <li>
                        <a href = "#" class = "py-2 px-3 hover:text-purple-400">Services</a>
                    </li>
                    <li>
                        <a href = "#" class = "py-2 px-3 hover:text-purple-400">Pricing</a>
                    </li>
                    <li>
                        <a href = "#" class = "py-2 px-3 hover:text-purple-400">Contact</a>
                    </li>
                    {/* Button in Nav Bar */}
                    <li>
                        <a href = "#" class = "py-2 px-3 bg-purple-700 hover:bg-purple-900 text-white rounded-xl">Get Started</a>
                    </li>
                </ul>

            </div>
        </nav>
    )
}