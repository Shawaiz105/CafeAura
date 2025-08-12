import { Link } from "react-router-dom";

export default function SignIn(){
    return(<>
    
    <div className="h-[100vh] BackgroundImageHandler flex justify-center items-center" style={{ backgroundImage: `url('/assets/images/SignIn.jpg')` }}>

    <div className="h-[95vh] w-[30vw] bg-paragraphColor p-4 rounded-md">

        <h1 className="text-5xl text-center font-LogoFont">Login</h1>

        <form action="" className="mt-4">
        <input type="text" placeholder="Enter User Email" className="w-full px-4 py-2 my-4 border rounded-full border-headingColor placeholder:text-primaryColor" />
        <input type="text" placeholder="Enter User Password" className="w-full px-4 py-2 my-4 border rounded-full border-headingColor placeholder:text-primaryColor" />
        <div className="flex justify-between ">
            <div className="flex items-center">
                <input type="checkbox" />&nbsp; <span>Remember Me</span>
            </div>
            <Link to="" className="font-bold duration-300 hover:text-headingColor">Forgot Password <span className="text-mutedColor">?</span></Link>
        </div>
  <button className="w-full mt-5 text-center main-button">Login</button>
  <p className="my-4 text-center font-paragraphFont">If You Don't have an Account? <Link to="/sign-up" className="font-bold text-headingColor hover:underline">Create One</Link></p>

        </form>

<p className="text-2xl font-bold text-center text-mutedColor">OR</p>

<Link to="" className="flex items-center justify-center w-full mt-4 main-button"><div className="flex items-center text-[1.3rem]"><ion-icon name="logo-google"></ion-icon></div>&nbsp;<p>Continue With Google</p></Link>
<Link to="" className="flex items-center justify-center w-full mt-4 main-button"><div className="flex items-center text-[1.3rem]"><ion-icon name="logo-apple"></ion-icon></div>&nbsp;<p>Continue With Apple</p></Link>
{/* <div className="text-[1.1rem] text-center my-2 text-headingColor hover:underline"> <Link to="/" >Back To Website</Link></div> */}

    </div>
    
    
    
    </div>
    
    </>
    )
}