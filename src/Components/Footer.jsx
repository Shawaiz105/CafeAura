import { Link } from "react-router-dom";

export default function Footer(){
    return(
        <>
        
        <div className="min-h-[80vh] relative pb-7 max-h-fit justify-center items-center bg-paragraphColor flex flex-wrap">
            <div className="p-4 w-[450px] ">
            <h1 className="text-6xl font-LogoFont">Caf<span className="text-headingColor">é</span>Aura</h1>
            <p className="my-4 font-paragraphFont">Welcome to CaféAura – a place where coffee meets passion. Dive into the enchanting world of aromas and flavors that awaken your senses and brighten your day.

At CaféAura, we believe every cup tells a story. From the first sip to the last, our brews are crafted to perfection, delivering a rich and memorable experience.</p>
<h1 className="text-2xl font-LogoFont"> Why Caf<span className="text-headingColor">é</span>Aura ?</h1>
            <p className="my-4 font-paragraphFont">Where every cup tells a story. Indulge in handcrafted coffee, savor delectable treats, and immerse yourself in a vibrant atmosphere.</p>
            </div>
            <div className="w-[300px] mx-5  h-80 ">
                <h1 className="text-5xl text-headingColor font-headingFont">Quicklinks</h1>
                <ul className="text-primaryColor">
                    <li className="my-4 "><Link className="font-bold hover:underline" to="Home">Home</Link></li>
                    <li className="my-4 "><Link className="font-bold hover:underline" to="About">About</Link></li>
                    <li className="my-4 "><Link className="font-bold hover:underline" to="Contact">Contact</Link></li>
                    <li className="my-4 "><Link className="font-bold hover:underline" to="products">products</Link></li>
                </ul>
            </div>
            <div className="w-[300px] mx-5  h-80 ">
                <h1 className="text-5xl text-headingColor font-headingFont">Information</h1>
                <ul className="text-primaryColor">
                    <li className="my-4">Location</li>
                    <li className="my-4">Menu</li>
                    <li className="my-4">Job</li>
                    <li className="my-4">Franchise</li>
                    <li className="my-4">Sales</li>
                    <li className="my-4">PartnerShip</li>
                    <li className="my-4">Discounts</li>
                </ul>
            </div>


        </div>
<div className="bg-primaryColor h-[7vh] flex justify-center items-center w-full text-paragraphColor">
    <p>&#xA9; 2025 Copyright : Shaikh Zaeem Zahid </p>
</div>
        

        {/* *Search Modal */}
<dialog id="Search_Icon_Modal" className="w-full px-12 py-6 rounded-md md:w-1/3 modal bg-paragraphColor/50 backdrop-blur-sm ">
    <div className="modal-box">
      <form method="dialog">
        <button className="absolute text-2xl duration-300 outline-none btn btn-sm text-secondaryColor hover:text-headingColor btn-ghost right-4 top-2">✕</button>

      </form>
      <h1 className='px-4 py-2 text-4xl text-primaryColor font-LogoFont'>Caf<span className="text-headingColor">é</span>Aura</h1>
      <div className="my-12">
        <input type="text" placeholder="Search Here..." className="w-full px-2 py-4 rounded-md outline-none text-primaryColor placeholder:text-primaryColor font-headingFont bg-primaryColor/40 bg-primaryTwo"/>
      </div>
      <div className="text-end">
        <button className="main-button">Search</button>
      </div>
    </div>
  </dialog>
        
        </>
    )
}