function Hero1(){
    return (
        <div className="bg-black text-white ">
        <div className="p-5">
            <h1  className="text-center text-6xl font-bold"> iPhone 17 Pro</h1>
            <h3  className="text-center text-3xl mt-1"> All out Pro</h3>
            </div>
            <div className="flex justify-center items-center gap-7 mt-1">
            <button className="px-6 py-2 bg-blue-700 text-white border-2 rounded-full border-blue-700 cursor-pointer"> Learn more</button>
            <button className="px-6 py-2 text-[#0071e3] border-2 border-[#0071e3] rounded-full hover:bg-[#0071e3] hover:text-white transition"> Buy</button>
        </div>
        <div  className="flex justify-center mt-10 border-none bg-black">
            <img src="./images/Header.jpg" alt="iphone17pro" className="w-[800px] h-auto object-cover rounded-xl"/>
        </div>
        </div>
    )
}

export default Hero1;