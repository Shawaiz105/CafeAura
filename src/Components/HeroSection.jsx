export default function HeroSection(){
    return (
        <>
        <div id="HeroSection" className="flex items-center justify-center h-[90vh] md:h-[90vh] mt-24 ">
            <div className="w-5/6 lg:w-1/2" data-aos="fade-up"
     data-aos-duration="1000">
                <p className="text-3xl font-headingFont text-headingColor">Welcome To,</p>
                <h1 className="text-8xl font-LogoFont">Caf<span className="text-headingColor">é</span>Aura</h1>
                <p className="font-paragraphFont text-[1.2rem] my-2">"Escape the ordinary at CaféAura, where the ambiance is as captivating as the cuisine. Immerse yourself in a unique atmosphere where soothing aromas, warm lighting, and contemporary design create a truly unforgettable dining experience. Our menu boasts a delectable fusion of flavors, from classic comfort foods to innovative creations, all crafted with the finest ingredients. "</p>

               <div className="flex my-6">
               <button className="main-button">Learn More <ion-icon name="alert"></ion-icon></button>
               <button className="secondary-button">View Menu &nbsp;<ion-icon name="newspaper"></ion-icon></button>
               </div>
            </div>
           
        </div>

        </>
    )
}