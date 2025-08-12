export default function SocialIcons(){
    return (
        <>
        <div className="min-h-[60vh] max-h-fit p-4 flex justify-center items-center " >
        <div className="BackgroundImageHandler min-h-[60vh] max-h-fit w-full " style={{ backgroundImage: `url('/assets/images/SocialIcons.jpg')` }}>
        
        <div className="flex flex-col items-center justify-center w-full h-[60vh] p-4 bg-headingColor/90">
        <h1 className="text-5xl text-paragraphColor font-headingFont">Follow Us On</h1>
        <div className="flex flex-wrap mt-8">
        <div className="flex items-center justify-center p-3 my-2 text-4xl border rounded-full hover:bg-paragraphColor hover:text-headingColor text-paragraphColor mx-7 border-paragraphColor"><ion-icon name="logo-instagram"></ion-icon></div>
        <div className="flex items-center justify-center p-3 my-2 text-4xl border rounded-full hover:bg-paragraphColor hover:text-headingColor text-paragraphColor mx-7 border-paragraphColor"><ion-icon name="logo-twitter"></ion-icon></div>
        <div className="flex items-center justify-center p-3 my-2 text-4xl border rounded-full hover:bg-paragraphColor hover:text-headingColor text-paragraphColor mx-7 border-paragraphColor"><ion-icon name="logo-twitch"></ion-icon></div>
        <div className="flex items-center justify-center p-3 my-2 text-4xl border rounded-full hover:bg-paragraphColor hover:text-headingColor text-paragraphColor mx-7 border-paragraphColor"><ion-icon name="logo-reddit"></ion-icon></div>
        <div className="flex items-center justify-center p-3 my-2 text-4xl border rounded-full hover:bg-paragraphColor hover:text-headingColor text-paragraphColor mx-7 border-paragraphColor"><ion-icon name="logo-github"></ion-icon></div>
        <div className="flex items-center justify-center p-3 my-2 text-4xl border rounded-full hover:bg-paragraphColor hover:text-headingColor text-paragraphColor mx-7 border-paragraphColor"><ion-icon name="logo-google-playstore"></ion-icon></div>
        </div>
        </div>
        
        </div>
        </div>
        </>
    )
}