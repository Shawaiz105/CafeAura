export default function Services(){

    let ServicesData = [
        {
          icon: "cafe",
          content: "Food and Beverage Service",
        },
        {
          icon: "cash",
          content: "Counter Service",
        },
        {
          icon: "bicycle",
          content: "Daily Deleivery",
        },
        {
          icon: "hammer",
          content: "Self-Service",
        },
        {
          icon: "gift",
          content: "Event Catering Service",
        },
        {
          icon: "wine",
          content: "Wine and Spirits",
        },
        {
          icon: "pizza",
          content: "Fast Food and Pizza",
        },
        {
          icon: "ice-cream",
          content: "Desserts and Sweets",
        },
      ];

    return (
        <>

    
        <div id="services" className="bg-[radial-gradient(circle_at_center,rgba(33,33,33,0),rgb(62,39,35)),repeating-linear-gradient(135deg,rgb(62,39,35)_0px,rgb(62,39,35)_1px,transparent_1px,transparent_4px),repeating-linear-gradient(45deg,rgb(139,69,19)_0px,rgb(139,69,19)_5px,transparent_5px,transparent_6px),linear-gradient(90deg,rgb(62,39,35),rgb(62,39,35))]  p-4 max-h-fit min-h-[90vh] ">
  <h1  className="text-center text-7xl font-headingFont text-paragraphColor">Services</h1>
  <div className="flex flex-wrap justify-center">

    {
        ServicesData.map((data,index)=>(

            <div key={index} className="flex flex-col items-center justify-center w-64 px-4 py-8 border-2 rounded-md border-paragraphColor text-paragraphColor max-h-fit min-h-60 m-4 hover:bg-[radial-gradient(circle_at_center,rgba(33,33,33,0),rgb(226,224,224)),repeating-linear-gradient(135deg,rgb(226,224,224)_0px,rgb(226,224,224)_1px,transparent_1px,transparent_4px),repeating-linear-gradient(45deg,rgb(255,255,255)_0px,rgb(255,255,255)_5px,transparent_5px,transparent_6px),linear-gradient(90deg,rgb(226,224,224),rgb(226,224,224))] hover:text-headingColor duration-300">
            <div className="text-center text-8xl">
            <ion-icon name={`${data.icon}`}></ion-icon>
            </div>
              <h1 className="text-[1.2rem]  text-center font-paragraphFont">{data.content}</h1>
              </div>

        ))
    }

    
      
   


  </div>



        </div>


        
        </>
    )
}