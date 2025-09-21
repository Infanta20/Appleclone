function Hero3(){
    return (
        <div className="bg-[#f5f5f7] text-black mt-5">
        <div className="p-5">
            <h1 className="text-center text-6xl font-bold"> iPhone 17 </h1>
            <h2 className="text-center text-3xl mt-1"> Magichromatic</h2>
            </div>

            <div className="flex justify-center items-center gap-7 mt-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 cursor-pointer"> Learn more</button>
            <button className="px-6 py-2 text-[#0071e3] border-2 border-[#0071e3] rounded-full hover:bg-[#0071e3] hover:text-white transition"> Buy</button>
        </div>
        <div className="flex justify-center mt-10">
            <img src="./images/Header3.jpg" alt="iphone17pro" className="h-200 w-350 object-cover rounded-xl "/>
        </div>
        </div>
    )
}

export default Hero3;