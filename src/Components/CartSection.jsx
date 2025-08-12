export default function CartSection(){
    return(
        <>

        <div className="h-[100vh] CartMenu right-[-700px] bg-headingColor/80 top-0 backdrop-blur-md w-full  md:w-1/2 lg:w-[30%] fixed  z-50">
      <div className="flex items-center justify-between px-4 border-b border-mutedColor">
        <h1 className="text-4xl font-headingFont text-paragraphColor">CART</h1>
      <div className="p-4 text-5xl CloseCart text-end text-paragraphColor hover:text-mutedColor "><ion-icon name="close"></ion-icon></div>
      </div>
        <div className="h-[50vh] overflow-auto">

       
        <div className="h-[70px] bg-mutedColor     justify-between my-2 flex mx-4 border border-mutedColor">
          <div className="flex">
          <img src="/assets/images/AboutUs.jpg" className="h-full w-[70px]" alt="" />
            <div className="">
                <h1 className="mx-4 text-2xl text-paragraphColor font-headingFont">Capchinlo</h1>
                <p className="mx-4 text-paragraphColor font-headingFont">$48</p>
            </div>
          </div>
          <div className="flex items-center justify-center px-4 text-2xl text-paragraphColor"><ion-icon name="close"></ion-icon></div>
        </div>
        <div className="h-[70px] bg-mutedColor     justify-between my-2 flex mx-4 border border-mutedColor">
          <div className="flex">
          <img src="/assets/images/AboutUs.jpg" className="h-full w-[70px]" alt="" />
            <div className="">
                <h1 className="mx-4 text-2xl text-paragraphColor font-headingFont">Capchinlo</h1>
                <p className="mx-4 text-paragraphColor font-headingFont">$48</p>
            </div>
          </div>
          <div className="flex items-center justify-center px-4 text-2xl text-paragraphColor"><ion-icon name="close"></ion-icon></div>
        </div>


        </div>

        <div className="h-full p-4 mt-4 border-t border-mutedColor">
            <div className="flex justify-between">
                <h1 className="text-[1.3rem] font-headingFont">Total</h1>
                <p className="text-[1.2rem] font-headingFont font-bold">$249</p>
            </div>
            <div className="flex justify-between">
                <h1 className="text-[1.3rem] font-headingFont">delievery charges</h1>
                <p className="text-[1.2rem] font-headingFont font-bold">$10</p>
            </div>
            <div className="flex justify-between">
                <h1 className="text-[1.3rem] font-headingFont">Discounted Price</h1>
                <p className="text-[1.2rem] font-headingFont font-bold">0.5%</p>
            </div>
            <p className="h-2 border-t border-mutedColor"></p>
            <div className="flex justify-between">
                <h1 className="text-[1.3rem] font-headingFont">Sub Total</h1>
                <p className="text-[1.2rem] font-headingFont font-bold">500$</p>
            </div>
        <button className="w-full py-2 mt-2 font-bold duration-300 border border-paragraphColor hover:bg-paragraphColor text-paragraphColor hover:text-headingColor">CHECK OUT</button>
        </div>
        
        
        </div>
        



        </>
    )
}