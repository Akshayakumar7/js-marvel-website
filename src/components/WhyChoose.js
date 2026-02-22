import { FaMapMarkerAlt, FaUserEdit, FaClipboardList, FaHandsHelping } from "react-icons/fa";

export default function FeatureCards() {
  const features = [
    {
      icon: <FaMapMarkerAlt size={24} className="text-white" />,
      title: "Expert Guidance",
      description: "Benefit from our team's seasoned expertise for a smooth buying experience",
    },
    {
      icon: <FaUserEdit size={24} className="text-white" />,
      title: "Personalized Service",
      description: "Our services adapt to your unique needs, making your journey stress-free",
    },
    {
      icon: <FaClipboardList size={24} className="text-white" />,
      title: "Transparent Process",
      description: "Stay informed with our clear and honest approach to buying your home",
    },
    {
      icon: <FaHandsHelping size={24} className="text-white" />,
      title: "Exceptional Support",
      description: "Providing peace of mind with our responsive and attentive customer service",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-[#264e96] text-white rounded-xl p-6 flex flex-col items-start gap-4 shadow-lg"
          >
            <div className="bg-white p-3 rounded-full">{feature.icon}</div>
            <h3 className="font-bold text-lg">{feature.title}</h3>
            <p className="text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
