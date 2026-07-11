"use client";

import { motion, AnimatePresence } from "motion/react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
};

export default function Modal({
  open,
  onClose,
  title,
  description,
}: Props) {
  return (
    <AnimatePresence>

      {open && (

        <motion.div

          initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          exit={{ opacity: 0 }}

          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm"

          onClick={onClose}

        >

          <motion.div

            initial={{ scale: .9, opacity: 0 }}

            animate={{ scale: 1, opacity: 1 }}

            exit={{ scale: .9, opacity: 0 }}

            transition={{ duration: .25 }}

            onClick={(e)=>e.stopPropagation()}

            className="w-[700px] max-w-[90vw] border-2 border-black bg-[#ECE8E1] p-10"

          >

            <h2 className="mb-6 text-5xl font-black uppercase">

              {title}

            </h2>

            <p className="mb-8 text-lg leading-relaxed">

              {description}

            </p>

            <button

              onClick={onClose}

              className="border-2 border-black px-6 py-3 uppercase font-bold hover:bg-black hover:text-white"

            >

              Close

            </button>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}