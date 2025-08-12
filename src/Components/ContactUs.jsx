export default function ContactUs() {

let ContactUsContent = [
    {
        icon:"location",
        content:"123 Latte Lane, Mocha District Downtown Brew City, Coffeeville"
    },
    {
        icon:"call",
        content:"+92 3482285599"
    },

    {
        icon:"mail",
        content:"zaeem@aptechgdn.net"
    }
];

  return (
    <>
      <div className="min-h-[80vh] max-h-fit flex-wrap  flex justify-between items-center " id="contact">
        <div className="lg:w-[48vw] w-full h-[70vh] p-4">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.9026292721487!2d67.02166071033527!3d24.86717497783276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e6b1566c46f%3A0x65318f4eb62c7aa8!2sAptech%20Computer%20Education%20Garden%20Center!5e0!3m2!1sen!2s!4v1735396104755!5m2!1sen!2s"
            width="100%"
            height="100%"
            loading="lazy"
          ></iframe>
        </div>
        <div className="p-4  sm:w-full md:w-[48vw] " data-aos="fade-up"
     data-aos-duration="1000">
          <h1 className="text-6xl text-center font-headingFont">Contact us</h1>
          <form action="">
            <input type="text"  className="w-full px-4 py-2 my-4 bg-transparent border rounded-md outline-none border-headingColor placeholder:text-primaryColor backdrop-blur-sm" placeholder="Name*" />
            <input type="text"  className="w-full px-4 py-2 my-4 bg-transparent border rounded-md outline-none border-headingColor placeholder:text-primaryColor backdrop-blur-sm"  placeholder="Email*"/>
            <input type="text"  className="w-full px-4 py-2 my-4 bg-transparent border rounded-md outline-none border-headingColor placeholder:text-primaryColor backdrop-blur-sm"  placeholder="Subject*"/>
            <textarea name="" className="w-full px-4 py-2 my-4 bg-transparent border rounded-md outline-none border-headingColor placeholder:text-primaryColor backdrop-blur-sm" id="" rows={4} placeholder="Enter Your Message*"></textarea>
            <div className="">
                <button type="submit" className="main-button">Submit</button>  
            </div>
          </form>
        </div>
        <div className="lg:w-full md:w-[50vw]  max-h-fit min-h-[30vh] bg-[radial-gradient(circle_at_center,rgba(33,33,33,0),rgb(62,39,35)),repeating-linear-gradient(135deg,rgb(62,39,35)_0px,rgb(62,39,35)_1px,transparent_1px,transparent_4px),repeating-linear-gradient(45deg,rgb(139,69,19)_0px,rgb(139,69,19)_5px,transparent_5px,transparent_6px),linear-gradient(90deg,rgb(62,39,35),rgb(62,39,35))] flex flex-wrap justify-around items-center ">

                {
                    ContactUsContent.map((data, index) => (
                        
                        <div key={index} className=" hover:text-primaryColor duration-300 w-[350px] flex flex-col justify-around items-center h-[25vh] flex-wrap m-4 p-4 text-paragraphColor">
                            <div className="text-5xl">
                            <ion-icon name={data.icon}></ion-icon>
                            </div>
                            <p className="text-center text-2xl font-paragraphFont">{data.content}</p>
                        </div>
        
                    ))
                }

        </div>
      </div>
      
    </>
  );
}
