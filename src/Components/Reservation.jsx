        export default function Reservation(){
            return(
                <>
                
                <div id="reservation" className="flex flex-wrap items-center justify-center min-h-[7 0vh]  max-h-fit">


        <div className="w-full md:w-1/2 h-[70vh] BackgroundImageHandler" style={{backgroundImage:`url(/assets/images/Reservation.jpg)`}}>
        
        <div className="flex flex-col items-center justify-center w-full h-full text-paragraphColor bg-secondaryColor/80">
        
        <h1 className="text-5xl font-headingFont">Make Your Resevertion</h1>
        <p className="text-[1.2rem] my-5 font-bold text-center">Experience the perfect ambiance and exquisite dining. Book your table now for an unforgettable culinary journey. Whether it's a special occasion or a casual outing, we're here to make it extraordinary.</p>
        </div>
        </div>
        <div data-aos="fade-up"
     data-aos-duration="1000" className="w-full md:w-1/2 h-[70vh] flex justify-center items-center">
       
       <form action="">
     
            <input type="text" placeholder="Name*" className="w-[40%] px-4 py-2 m-4 outline-none placeholder:text-primaryColor" />
            <input type="tel" placeholder="Number*" className="w-[40%] px-4 py-2 m-4 outline-none placeholder:text-primaryColor" />
            <input type="text" placeholder="Email*" name="" className="outline-none  placeholder:text-primaryColor w-[85%] m-4 px-4 py-2" id="" />
            <select name="" className=" w-[40%] m-4 py-2 outline-none px-4" id="">
                <option value="">Select A Day</option>
                <option value="">2/2/25</option>
                <option value="">2/2/25</option>
                <option value="">2/2/25</option>
                <option value="">2/2/25</option>
                <option value="">2/2/25</option>
                <option value="">2/2/25</option>
            </select>
            <select name="" className=" w-[40%] m-4 py-2 outline-none px-4" id="">
                <option value="">Select A Time</option>
                <option value="">12:00am to 3:00pm</option>
                <option value="">12:00am to 3:00pm</option>
                <option value="">12:00am to 3:00pm</option>
                <option value="">12:00am to 3:00pm</option>
                <option value="">12:00am to 3:00pm</option>
                <option value="">12:00am to 3:00pm</option>
            </select>
            <button className="w-[85%] m-4 main-button">Book A Table</button>
       </form>
        
        </div>

                </div>
                
                </>
            )
        }