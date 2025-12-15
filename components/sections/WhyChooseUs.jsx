import { FaShieldAlt } from "react-icons/fa";
import { IoTimeOutline } from "react-icons/io5";
import { FaDollarSign } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FaShieldAlt size={40} className="text-white" />,
      title: "100% Reliable",
      desc: "Professional service with guaranteed delivery",
    },
    {
      icon: <IoTimeOutline size={40} className="text-white" />,
      title: "Express Delivery",
      desc: "Fast delivery options for urgent needs",
    },
    {
      icon: <FaDollarSign size={40} className="text-white" />,
      title: "Cash on Delivery",
      desc: "Pay when you receive your order",
    },
    {
      icon: <MdLocationOn size={40} className="text-white" />,
      title: "Real-time Tracking",
      desc: "Track your order every step of the way",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-center text-4xl font-bold text-gray-900 mb-16">
        Why Choose Jutt Express?
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
        {features.map((feature, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className="bg-blue-500 w-24 h-24 flex items-center justify-center rounded-full shadow-md">
              {feature.icon}
            </div>

            <h3 className="mt-6 text-xl font-semibold text-gray-900">
              {feature.title}
            </h3>

            <p className="mt-2 text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
