import { FaWhatsapp } from "react-icons/fa";
import { IoBagHandle } from "react-icons/io5";
import { MdDeliveryDining } from "react-icons/md";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: <FaWhatsapp size={42} />,
      title: "Order via WhatsApp",
      desc: "Send us your order details through WhatsApp",
    },
    {
      number: "02",
      icon: <IoBagHandle size={42} />,
      title: "We Shop for You",
      desc: "Our team purchases your items with care",
    },
    {
      number: "03",
      icon: <MdDeliveryDining size={42} />,
      title: "Express Delivery",
      desc: "Fast delivery right to your doorstep",
    },
  ];

  return (
    <section className="bg-black text-white py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              
              <h3 className="text-3xl font-bold text-blue-500">{step.number}</h3>

              <div className="flex justify-center mt-6 mb-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center">
                    {step.icon}
                  </div>
                  <div className="h-[2px] w-24 bg-blue-500 absolute top-1/2 left-full" />
                </div>
              </div>

              <h4 className="text-xl font-bold">{step.title}</h4>
              <p className="text-gray-400 mt-2">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
