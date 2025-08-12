import { Link } from "react-router-dom";

export default function Navbar() {
  const navLinks = [
    { name: "Home", id: "HeroSection" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
    { name: "Products", id: "products" },
    { name: "Services", id: "services" },
    { name: "Reservation", id: "reservation" },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header>
        <nav
          id="navbar"
          className="fixed top-0 z-40 flex items-center justify-between w-full shadow-xl backdrop-blur-md"
        >
          <h1 className="px-4 py-2 text-4xl text-primaryColor font-LogoFont">
            Caf<span className="text-headingColor">é</span>Aura
          </h1>
          <ul className="items-center hidden md:flex">
            {navLinks.map((links, index) => (
              <li
                key={index}
                className="mx-4 font-bold duration-300 hover:text-headingColor font-paragraphFont"
              >
                <button
                  onClick={() => scrollToSection(links.id)}
                  className="focus:outline-none"
                >
                  {links.name}
                </button>
              </li>
            ))}
          </ul>

          <ul className="flex items-center">
            <li
              className="mx-4 font-bold duration-300 hover:text-headingColor"
            >
              <ion-icon
                name="search"
                onclick="Search_Icon_Modal.showModal()"
              ></ion-icon>
            </li>
            <li className="mx-4 font-bold duration-300 hover:text-headingColor">
              <Link to="sign-in">
                <ion-icon name="person"></ion-icon>
              </Link>
            </li>
            <li className="mx-4 font-bold duration-300 hover:text-headingColor Cart">
              <ion-icon name="cart"></ion-icon>
            </li>
            <li className="flex mx-4 font-bold duration-300 ShowMenu hover:text-headingColor md:hidden">
              <ion-icon name="menu"></ion-icon>
            </li>
            <li className="hidden mx-4 font-bold duration-300 HideMenu hover:text-headingColor md:hidden">
              <ion-icon name="close"></ion-icon>
            </li>
          </ul>
        </nav>
        <nav>
          <ul className="z-50 fixed w-full py-3 SecondMenu top-[-250px] bg-headingColor md:hidden">
            {navLinks.map((links, index) => (
              <li
                key={index}
                className="text-[1.2rem] font-headingFont text-center"
              >
                <button
                  onClick={() => scrollToSection(links.id)}
                  className="hover:text-primaryColor text-paragraphColor focus:outline-none"
                >
                  {links.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
