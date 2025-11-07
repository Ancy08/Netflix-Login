import Navbar from "./components/Navbar"
import Signin from "./components/Signin"
import Body from "./components/Body"
function App() {

  return (
    <div className="min-h-screen flex justify-center items-center bg-black    
        md:bg-[url('https://wallpapers.com/images/hd/netflix-background-gs7hjuwvv2g0e9fj.jpg')] 
        md:bg-cover md:bg-center md:bg-no-repeat">
      <div className="w-full bg-black/60 backdrop-blur-sm max-w-md p-6">
      <Navbar />
      <Signin />
      <Body />

    </div>
    </div>
    
    
  )
}

export default App
