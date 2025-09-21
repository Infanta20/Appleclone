function Aside3(){
    return(
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-6">
            {/*iPad Air section*/}
        <div className="bg-[#f5f5f7] text-black text-center p-8">
            <h1 className="text-4xl font-bold"> Ipad <span className="text-blue-600 font-sans"> air</span></h1>
            <p className="text-xl mt-2"> Now supercharged by the M3 chip.</p>
        

            {/*Buttons*/ }
        <div className="flex justify-center gap-5 mt-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 cursor-pointer"> Learn More</button>
            <button className="px-6 py-2 text-[#0071e3] border-2 border-[#0071e3] rounded-full hover:bg-[#0071e3] hover:text-white transition"> Buy</button>
        </div>
            {/*Images*/}
            <div className="flex justify-center mt-6">
                <img src="./images/ipad.jpg" alt="iPad"  className="max-h-72 object-contain" />

            </div>
            </div>

            {/*Exchange*/ }

          <div className="bg-white text-black text-center p-8">
        <div className="flex justify-center items-center gap-2"> 
            <img src="./images/apple-logo.png" alt="watch"  className="h-10 w-10" />
            <h1 className="text-4xl font-bold"> Trade In</h1>
            </div>
            <p className="text-xl mt-2"> Upgrade and save.</p>
            <p className="text-xl mt-2"> It's that easy.</p>
             {/* Button */}
        <div className="flex justify-center gap-5 mt-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 cursor-pointer"> Get your estimate</button>
           
        </div>

        {/* Image */}
          <div  className="flex justify-center mt-10">
            <img src="./images/tradein.jpg" alt="iPhone old/New" className="max-h-72 object-contain"/>
        </div>
        </div>
        </div>
    )

}
export default Aside3;