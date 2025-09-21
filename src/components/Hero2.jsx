function Hero2(){
    return (
        <div className="bg-[#f5f5f7] text-black mt-4 mb-5">
        <div className="p-5">
            <h1  className="text-center text-6xl font-bold"> iPhone Air</h1>
            <h3 className="text-center text-3xl mt-1"> The thinnest phone ever.</h3>
            <h3 className="text-center text-3xl mt-1"> With the power of pro inside.</h3>
            </div>
              <div className="flex justify-center mt-10 border-none">
            <img src="./images/Header2.jpg" alt="iphone17pro"  className="h-150 w-350 object-cover rounded-xl "/>
        </div>
            <div className="flex justify-center gap-5 mt-10 border-none">
            <button  className="px-6 py-2 bg-blue-700 text-white border-2 rounded-full border-blue-700 cursor-pointer"> Learn more</button>
            <button  className="px-6 py-2 text-[#0071e3] border-2 border-[#0071e3] rounded-full hover:bg-[#0071e3] hover:text-white transition"> Buy</button> 
        </div>
      
        </div>
    )
}

export default Hero2;