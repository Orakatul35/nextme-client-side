import { FaHandshake, FaExchangeAlt, FaHome } from "react-icons/fa";
import "./Css/Service.css"; 
const Service = () => {
  return (
    <section className="bg-white">
      {/* Service Cards Section */}
      <div className="grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 mx-auto text-center sm:grid-cols-2 md:grid-cols-3">
        <div>
          <FaHandshake className="mx-auto mb-4 text-5xl text-orange-500" />
          <h3 className="mb-2 text-lg font-semibold text-orange-500 md:text-xl">Matching Lifestyles</h3>
          <p className="text-sm text-gray-600 md:text-base">
            Find roommates that fit your preferences and lifestyle with personalized search results curated by our matching algorithm.
          </p>
        </div>

        <div>
          <FaExchangeAlt className="mx-auto mb-4 text-5xl text-orange-500" />
          <h3 className="mb-2 text-lg font-semibold text-orange-500 md:text-xl">Scam & Spam Free</h3>
          <p className="text-sm text-gray-600 md:text-base">
            A.I. and human vetted profiles. We keep the scammers out, and allow real people to connect safely on our platform with secure in-app messaging.
          </p>
        </div>

        <div>
          <FaHome className="mx-auto mb-4 text-5xl text-orange-500" />
          <h3 className="mb-2 text-lg font-semibold text-orange-500 md:text-xl">Save Time</h3>
          <p className="text-sm text-gray-600 md:text-base">
            Connect with potential roommates that are relevant and have a mutual intent. Refine and filter out any that are not a good fit. Chat with just those that matter.
          </p>
        </div>
      </div>

      {/* Bottom Orange Banner with Typewriter Effect */}
      <div className="px-4 py-10 text-center text-white bg-orange-700">
        <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
          <span className="typewriter">Finding a great roommate should be hassle free.</span>
        </h2>
      </div>
    </section>
  );
};

export default Service;
