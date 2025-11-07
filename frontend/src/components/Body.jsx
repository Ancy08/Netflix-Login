function Body() {
    return (
        <div className=" p-4">
            <label className="text-gray-300 text-xl flex gap-2">
                <input type="checkbox" className="bg-none border border-gray-300 accent-gray-400"></input>Remember me ?
            </label>
            <p className="text-xl mt-4 text-gray-300">New to Netflix?<b className="text-white">Sign Up Now.</b></p>
            <p className="text-gray-300 mt-1">This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
            <p className="text-gray-300 mt-1">The information collected by Google reCAPTCHA is subject to the Google <span className="text-blue-500 cursor-pointer"> Privacy Policy</span> and <span className="text-blue-500 cursor-pointer">Terms of Service</span>, and is used for providing, maintaining, and improving the reCAPTCHA service and for general security purposes (it is not used for personalised advertising by Google).</p>

        </div>
    )
}
export default Body 