function Aside2(){
    return(
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-6">
            {/*Airpods section*/}
        <div className="bg-[#f5f5f7] text-black text-center p-8">
            <h1 className="text-4xl font-bold"> Watch SE3</h1>
            <p className="text-xl mt-2"> Walk it. Talk it. Track it. Love it.</p>
        

            {/*Buttons*/ }
        <div className="flex justify-center gap-5 mt-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 cursor-pointer"> Learn More</button>
            <button className="px-6 py-2 text-[#0071e3] border-2 border-[#0071e3] rounded-full hover:bg-[#0071e3] hover:text-white transition"> Buy</button>
        </div>
            {/*Images*/}
            <div className="flex justify-center mt-6">
                <img src="./images/watch2.jpg" alt="Watch"  className="max-h-72 object-contain" />

            </div>
            </div>
            {/*Watch section*/ }

          <div className="bg-black text-white text-center p-8">
        <div className="flex justify-center items-center gap-2"> 
            <img src="./images/apple-logo.png" alt="watch"  className="h-10 w-10" />
            <h1 className="text-4xl font-bold"> WATCH ULTRA 3</h1>
            </div>
            <h3 className="text-xl mt-2"> Personal Beast.</h3>
             {/* Button */}
        <div className="flex justify-center gap-5 mt-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 cursor-pointer"> Learn More</button>
            <button className="px-6 py-2 text-[#0071e3] border-2 border-[#0071e3] rounded-full hover:bg-[#0071e3] hover:text-white transition"> Buy</button>
        </div>

        {/* Image */}
          <div  className="flex justify-center mt-10">
            <img src="./images/watch.jpg" alt="Apple Watch" className="max-h-72 object-contain"/>
        </div>
        </div>
        </div>
    )

}
export default Aside2;