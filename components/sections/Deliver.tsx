export default function Deliver() {
  const items = [
    {
      iconBg: "bg-orange-500",
      icon: "🍕",
      title: "Food & Beverages",
      urdu: "کھانا اور کھانے",
      desc: "Fresh meals delivered fast",
    },
    {
      iconBg: "bg-blue-500",
      icon: "💊",
      title: "Medicine & Healthcare",
      urdu: "دوائیاں اور صحت",
      desc: "Urgent medical supplies",
    },
    {
      iconBg: "bg-green-500",
      icon: "🛒",
      title: "Groceries & Daily Needs",
      urdu: "گرو سری اور روزمرہ",
      desc: "Daily essentials delivered",
    },
    {
      iconBg: "bg-purple-500",
      icon: "📄",
      title: "Documents & Parcels",
      urdu: "دستاویزات اور پارسل",
      desc: "Safe document delivery",
    },
    {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
    {
      iconBg: "bg-orange-500",
      icon: "🛠️",
      title: "Emergency Items",
      urdu: "ایمرجنسی اشیاء",
      desc: "Urgent item delivery",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
      {
      iconBg: "bg-pink-500",
      icon: "🎁",
      title: "Gifts & Special Items",
      urdu: "تحائف اور خاص اشیاء",
      desc: "Special occasion deliveries",
    },
  ];

  return (
    <section id="services" className="bg-black py-16 px-6">
      {/* Heading */}
      <h1 className="text-center text-4xl font-extrabold text-white">
        What We Can Deliver?
      </h1>
      <p className="text-center text-gray-300 mt-2 text-xl">
        ہم کیا پہنچا سکتے ہیں؟
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-12  ">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-8 flex flex-col justify-between "
          >
            <div className="flex items-center gap-4">
              <div className={`w-15 h-15 rounded-xl flex items-center justify-center text-3xl text-white ${item.iconBg}`}>
                {item.icon}
              </div>

              <div>
                <h2 className="text-gray-400 text-xl font-semibold">
                  {item.title}
                </h2>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-blue-600 text-right text-lg font-medium">
                {item.urdu}
              </p>
              <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
