import { Dialog } from "@headlessui/react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { Navigation } from "swiper/modules";
import login1 from "../assets/login.jpg";
import reg1 from "../assets/reg.jpg";
import hp from "../assets/hp.jpg";
import hp1 from "../assets/hp1.jpg";
import hp2 from "../assets/hp2.jpg";
import hp3 from "../assets/hp3.jpg";
import ca1 from "../assets/ca1.jpg";
import ca2 from "../assets/ca2.jpg";
import ca2_1 from "../assets/ca2_1.jpg";
import ca3 from "../assets/ca3.jpg";
import ca4 from "../assets/ca4.jpg";
import ca4_1 from "../assets/ca4_1.jpg";
import ca5 from "../assets/ca5.jpg";
import ba1 from "../assets/ba1.jpg";
import ba2 from "../assets/ba2.jpg";
import pd1 from "../assets/pd.jpg";
import pd2 from "../assets/pd2.jpg";
import pd3 from "../assets/pd3.jpg";

const galleryMap: Record<string, string[]> = {
  "oas-app": [
    login1,
    reg1,
    hp,
    hp1,
    hp2,
    hp3,
    ca1,
    ca2,
    ca2_1,
    ca3,
    ca4,
    ca4_1,
    ca5,
    ba1,
    ba2,
    pd1,
    pd2,
    pd3,
  ],
};

interface ProjectScreenshotModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  galleryId: string;
}

const ProjectScreenshotModal = ({
  isOpen,
  onClose,
  projectName,
  galleryId,
}: ProjectScreenshotModalProps) => {
  const screenshots = galleryMap[galleryId] ?? [];

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" aria-hidden="true" />
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative bg-blue-950/95 backdrop-blur-xl
          border border-blue-800/60 rounded-2xl
          p-5 w-full max-w-lg shadow-2xl"
      >
        <Dialog.Title className="text-lg mb-4 text-center text-white font-karla font-semibold">
          {projectName}
        </Dialog.Title>
        <Swiper navigation modules={[Navigation]} className="h-[68vh]">
          {screenshots.map((src, i) => (
            <SwiperSlide key={i} className="flex items-center justify-center">
              <img
                src={src}
                alt={`${projectName} screenshot ${i + 1}`}
                loading="lazy"
                className="max-h-full rounded-xl object-contain"
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <button
          type="button"
          onClick={onClose}
          title="Close screenshot preview"
          className="mt-4 w-full py-2.5 rounded-lg
            bg-blue-800 hover:bg-blue-700 transition text-white font-karla cursor-pointer"
        >
          Close
        </button>
      </motion.div>
    </Dialog>
  );
};

export default ProjectScreenshotModal;
