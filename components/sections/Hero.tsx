import Image from "next/image";
import Link from "next/link";
export default function Hero() {
  return (
    <div className="relative w-full h-[100vh]">

      {/* Background Image + Blue Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/background.jpg" // ← اپنی امیج یہاں رکھیں (public folder میں)
          alt="Delivery background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-blue-600/70"></div>
      </div>

      {/* Navbar */}
     <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] bg-white shadow-lg rounded-full px-6 py-3 flex items-center justify-between z-50">

        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src="/logo.webp" width={80} height={80} alt="Hukam Express" />
          <h1 className="font-bold text-lg text-black ">JUTT EXPRESS</h1>
        </div>

        {/* Menu Items */}
        <nav className="flex items-center gap-6">
          <a className="flex items-center gap-1 text-blue-600 font-medium" href="#">
            <i className="ri-home-4-line"></i> Home
          </a>
          <Link className="flex items-center gap-1 text-gray-700" href="#services">
            <i className="ri-settings-3-line"></i> Services
          </Link>
          <a className="flex items-center gap-1 text-gray-700" href="#">
            <i className="ri-motorbike-line"></i> Become Rider
          </a>
          <a className="flex items-center gap-1 text-gray-700" href="#">
            <i className="ri-store-3-line"></i> Register Your Store
          </a>
        </nav>

        {/* Order Button */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-full flex items-center gap-2">
          <i className="ri-shopping-cart-2-line text-lg"></i>
          Order Now
        </button>
      </header>

      {/* Urdu Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4">

        <h1 className="text-6xl font-bold text-orange-400 mb-6">
          آپ کا حکم..... ہم حاضر!
        </h1>

        {/* <p className="text-xl leading-relaxed">
          نہ بازار کی دھکم پیل <br />
          نہ کورئیر کا 3 دن تک انتظار <br />
          HukamExpress.com پر آرڈر کریں <br />
          45 minutes میں Parcel آپ کے پاس
        </p> */}
        <h3 className="text-6xl leading-relaxed">
           نہ بازار کی دھکم پیل  </h3>
        
        <h3 className="text-4xl"> نہ کورئیر کا 3 دن تک انتظار </h3>
         <h3 className="text-4xl"> HukamExpress.com پر آرڈر کریں</h3> 
         <h3 className="text-4xl">45 minutes میں Parcel آپ کے پاس </h3> 
        
      

      </div>

    </div>
  );
}
