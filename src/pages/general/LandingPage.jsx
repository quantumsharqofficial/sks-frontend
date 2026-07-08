import React, { useState } from "react";
import { Icon } from "@iconify/react";
import layerLogo from "../../assets/logo/logo-1-removebg.png";
import mainCenterLogo from "../../assets/logo/logo-transparent.png";
import sakthiLogo from "../../assets/logo/new-clinic-logo-removebg.png";
import { Link } from "react-router-dom";
import { Modal } from "antd";

const LandingPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);
  return (
    <div className="min-h-screen w-screen overflow-auto bg-linear-to-br from-slate-900 via-[#5b2a9d] to-[#2d0a48] relative">
      <div className="relative z-10 h-full flex flex-col">
        <header className="flex items-center justify-between px-8 md:px-16 mt-4">
          <div className="flex-1 flex flex-col items-center">
            <img
              src={mainCenterLogo}
              alt="SKS Hospital"
              className="h-[15vh] w-auto object-contain hover:scale-110 transition-transform duration-500 drop-shadow-2xl"
            />
          </div>
        </header>

        <div className="flex flex-col items-center justify-center my-2">
          <a
            href="https://www.skshospital.org/"
            className="text-lg text-purple-100 hover:text-purple-300 transition-colors mt-1"
            target="_blank"
            rel="noopener noreferrer"
          >
           www.skshospital.org
          </a>
        </div>

        <main className="flex items-center justify-center px-8 md:px-16">
          <div>
            <div className="max-w-6xl w-full bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-white/20 hover:bg-white/15 transition-all duration-500">
              <p className="text-sm md:text-base text-gray-200 leading-relaxed text-justify">
                <span className="text-purple-400 font-semibold">
               SKS HOSPITAL & POSTGRADUATE MEDICAL INSTITUTE
                </span>{" "}
                stands as a beacon of modern healthcare, seamlessly blending
                physiotherapy, manual therapy, and movement therapy all under
                one roof. Renowned for its specialized approach in assessing and
                crafting personalized treatment plans that target movement and
                functional impairments, the clinic places a distinctive emphasis
                on comprehensive spine care. Embracing cutting-edge,
                evidence-informed practices,  SKS HOSPITAL Centre has earned
                its reputation for ethical and compassionate care. In its
                continuous evolution, the clinic now proudly offers pelvic floor
                rehabilitation and rehabilitative strength and conditioning,
                complementing its foray into preventive medicine. With offerings
                like postural screening paired with bespoke corrective
                exercises, the clinic commits to ensuring long-term spinal and
                overall health. By prioritizing movement health, Ram
                Physiotherapy Centre invites you to{" "}
                <span className="text-pink-400 font-semibold">
                  "Fortify your posture today and embrace a future free from
                  pain."
                </span>
              </p>
            </div>
          </div>
        </main>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 pb-4 px-8 md:px-16 mt-8">
          {/* Patient Login Card */}
          <Link
            to="/patient/login"
            className="w-full max-w-md bg-white/90 backdrop-blur-xl border border-pink-200/50 rounded-3xl py-10 px-8 text-center shadow-[0_25px_65px_rgba(0,0,0,0.35)] transition transform hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(236,72,153,0.4)]"
          >
            <p className="text-xs uppercase tracking-[0.5em] text-pink-500 mb-4 font-bold">
              Patient Portal
            </p>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Patient Login
            </h2>
            <p className="text-sm text-gray-600">
              Access your personalized dashboard to view appointments, track pain progress, and manage your health journey.
            </p>
          </Link>

          {/* Staff Login Card */}
          <Link
            to="/login"
            className="w-full max-w-md bg-white/90 backdrop-blur-xl border border-white/50 rounded-3xl py-10 px-8 text-center shadow-[0_25px_65px_rgba(0,0,0,0.35)] transition transform hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          >
            <p className="text-xs uppercase tracking-[0.5em] text-gray-400 mb-4 font-bold">
              Clinic Staff
            </p>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Staff Login
            </h2>
            <p className="text-sm text-gray-600">
              Use your registered credentials and we will automatically forward
              you to the right workspace based on your designation.
            </p>
          </Link>
        </div>
      </div>

      <button
        onClick={showModal}
        className="max-sm:hidden cursor-pointer fixed bottom-6 right-6 bg-linear-to-br from-pink-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all duration-300 animate-bounce z-50"
        title="Customer Support"
      >
        <Icon icon="fluent:chat-help-24-filled" className="w-8 h-8" />
      </button>

      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        centered
        width={400}
      >
        <div className="flex flex-col items-center mb-6">
          <div className="bg-blue-100 rounded-full p-4 mb-3">
            <Icon
              icon="solar:headphones-square-bold-duotone"
              width="24"
              height="24"
            />
          </div>
          <h1 className="text-3xl font-extrabold text-blue-800 mb-2">
            Customer Support
          </h1>
          <p className="text-base text-blue-500 mb-1">
            We're here to help you!
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-5 mb-4">
          <p className="text-lg text-gray-700">
            We charge{" "}
            <span className="font-bold text-green-600 text-xl">₹750/hour</span>{" "}
            for support services.
          </p>
        </div>

        <div className="text-sm text-gray-500 text-center">
          <p>
            For assistance, email us at{" "}
            <a
              href="mailto:quantumsharqofficial@gmail.com"
              className="text-blue-600 underline hover:text-blue-800"
            >
              quantumsharqofficial@gmail.com
            </a>
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default LandingPage;
