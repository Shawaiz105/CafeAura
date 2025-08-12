export default function Section1() {
  return (
    <>
     <div className="bg-[radial-gradient(circle_at_center,rgba(33,33,33,0),rgb(62,39,35)),repeating-linear-gradient(135deg,rgb(62,39,35)_0px,rgb(62,39,35)_1px,transparent_1px,transparent_4px),repeating-linear-gradient(45deg,rgb(139,69,19)_0px,rgb(139,69,19)_5px,transparent_5px,transparent_6px),linear-gradient(90deg,rgb(62,39,35),rgb(62,39,35))] flex-wrap p-4 max-h-fit min-h-[50vh] flex justify-around items-center">
  {[
    { icon: "cafe", title: "Orders Per Day", value: "5000" },
    { icon: "happy", title: "Happy Customers", value: "12000" },
    { icon: "bicycle", title: "Daily Delivery", value: "3000" },
  ].map((item, index) => (
    <div
      key={index}
      className="flex items-center justify-around px-4 py-8 my-4 duration-300 border-2 rounded-lg hover:bg-[radial-gradient(circle_at_center,rgba(33,33,33,0),rgb(226,224,224)),repeating-linear-gradient(135deg,rgb(226,224,224)_0px,rgb(226,224,224)_1px,transparent_1px,transparent_4px),repeating-linear-gradient(45deg,rgb(255,255,255)_0px,rgb(255,255,255)_5px,transparent_5px,transparent_6px),linear-gradient(90deg,rgb(226,224,224),rgb(226,224,224))] hover:text-headingColor w-fit text-paragraphColor"
    >
      <div className="flex flex-col items-center justify-between w-64 h-fit border-paragraphColor">
        <div className="text-center text-8xl">
          <ion-icon name={item.icon}></ion-icon>
        </div>
        <p>{item.title}</p>
        <p className="text-4xl">{item.value}</p>
      </div>
    </div>
  ))}
</div>


     
    </>
  );
}
