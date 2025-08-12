export default function Products() {
    const products = [
      {
        id: 1,
        name: "Cappuccino",
        price: "$49",
        image: "/assets/images/product1.jpg",
      },
      {
        id: 2,
        name: "Latte",
        price: "$59",
        image: "/assets/images/product2.jpg",
      },
      {
        id: 3,
        name: "Espresso",
        price: "$39",
        image: "/assets/images/product3.jpg",
      },
      {
        id: 4,
        name: "Americano",
        price: "$29",
        image: "/assets/images/product4.jpg",
      },
    ];
  
    return (
      <>
        <div className="min-h-[80vh] max-h-fit p-4" id="products">
          <h3 className="text-5xl text-center font-headingFont">
            Most Popular Coffees
          </h3>
          <p className="my-4 text-center font-paragraphFont">
          From the bold and robust Espresso to the smooth and creamy Latte, popular coffees worldwide include Arabica and Robusta blends, often enjoyed with milk, sugar, and various flavorings.
          </p>
          <div className="min-h-[50vh] max-h-fit flex flex-wrap justify-evenly items-center">
            {products.map((product) => (
              <div data-aos="fade-up"
     data-aos-duration="1000"
                key={product.id}
                className="group my-4 h-[50vh] w-[250px] BackgroundImageHandler"
                style={{ backgroundImage: `url('${product.image}')` }}
              >
                <div className="flex-col items-center justify-between hidden w-full h-full p-6 group-hover:flex bg-primaryColor/50 backdrop-blur-lg text-paragraphColor">
                  <h1 className="text-4xl text-center font-headingFont">
                    {product.name}
                  </h1>
                  <p className="text-6xl font-LogoFont">{product.price}</p>
                  <button className="main-button">Add To Cart</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }
  