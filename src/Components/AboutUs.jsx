export default function AboutUs(){
    return(
        <>
        <div className="h-[120vh] w-full flex" id="about">
        <div
  className="hidden w-2/5 bg-fixed lg:h-full md:h-4/5 md:flex"
  style={{
    backgroundImage: `url('/assets/images/AboutUs.jpg')`,
    backgroundSize: 'contain',
    backgroundPosition: 'center',
  }}
>

</div>
        <div className="w-full md:w-3/5" data-aos="fade-up"
     data-aos-duration="1000">
        
        <h1 className="lg:mt-20 text-8xl lg:text-[10rem] text-primaryColor font-headingFont text-center">About us.</h1>

        <div className="flex flex-wrap w-full">
            <div className="md:w-full lg:w-1/2">
               <p className="p-4 font-semibold font-paragraphFont">At CaféAura, we believe that dining is more than just a meal; it's an experience. We're passionate about creating a space where you can escape the ordinary and immerse yourself in a world of captivating flavors and soothing ambiance.</p>
            </div>
            <div className="md:h-full lg:w-1/2">
            <p className="p-4">Here's an "About Us" content for a cafe website named "CaféAura":

About CaféAura

At CaféAura, we believe that dining is more than just a meal; it's an experience. We're passionate about creating a space where you can escape the ordinary and immerse yourself in a world of captivating flavors and soothing ambiance.

Our menu is a delightful fusion of classic comfort foods and innovative creations, all crafted with the finest ingredients sourced locally and globally. From our signature brunch dishes to our handcrafted cocktails and expertly brewed coffees, we strive to offer a diverse selection that caters to every palate.</p>
            <p className="p-4">Here's an "About Us" content for a cafe website named "CaféAura":

About CaféAura

At CaféAura, we believe that dining is more than just a meal; it's an experience. 
 </p>
       
            </div>
        </div>
        
        </div>

        </div>
       
        </>
    )
}