import { Link } from "react-router-dom";

export default function SignUp(){
    return(
        <>
        <div className="h-[120vh] BackgroundImageHandler flex justify-center items-center" style={{ backgroundImage: `url('/assets/images/SignUp.jpg')` }}>

<div className="min-h-[90vh] max-h-fit  w-[30vw] bg-paragraphColor p-4 rounded-md">

    <h1 className="text-5xl text-center font-LogoFont">Register</h1>

    <form action="" className="mt-4">
    <input type="text" placeholder="Enter User Name" className="w-full px-4 py-2 my-4 border rounded-full border-headingColor placeholder:text-primaryColor" />
    <input type="email" placeholder="Enter User Email" className="w-full px-4 py-2 mt-4 border rounded-full border-headingColor placeholder:text-primaryColor" />
    <p className="my-2 font-semibold font-headingFont">"We'll never share your email with anyone else."</p>
    <input type="Password" placeholder="Enter User Password" className="w-full px-4 py-2 my-4 border rounded-full border-headingColor placeholder:text-primaryColor" />
 
<button className="w-full mt-5 text-center main-button">Register</button>
<p className="my-4 text-center font-paragraphFont">If Already have an Account? <Link to="/sign-in" className="font-bold text-headingColor hover:underline">Sign In</Link></p>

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