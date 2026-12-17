
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ContactForm } from "./form";

const items = [
  {
    title: "How do the daily words reach me?",
    answer:
      "Share your number with us and we'll send you 50 new words every day on your WhatsApp. You can also learn new words in the \"Learn new words\" section.",
  },
  {
    title: "What is the 90-day roadmap?",
    answer:
      "A plan built from your background that tells you what to practise every day until you are fluent in English.",
  },
  {
    title: "Which words will I learn?",
    answer:
      "Words from stories and research papers on the subjects you choose.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function FaqItem({
  item,
  open,
  onToggle,
  id,
}: {
  item: (typeof items)[number];
  open: boolean;
  onToggle: () => void;
  id: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      animate={{
        backgroundColor: open
          ? "var(--background)"
          : "rgba(255,255,255,0.08)",
      }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-3xl max-sm:rounded-2xl"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        id={`${id}-button`}
        className={`flex w-full items-center justify-between gap-4 px-7 py-5 text-left transition-colors duration-300 max-sm:px-4 max-sm:py-4 ${
          open ? "text-foreground" : "text-background"
        }`}
      >
        <span className="text-xl font-bold max-sm:text-sm">
          {item.title}
        </span>

        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-highlight text-2xl font-extrabold leading-none text-foreground max-sm:size-7 max-sm:text-xl"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <p className="px-7 pb-6 text-base leading-relaxed text-foreground/80 max-sm:px-4 max-sm:pb-4 max-sm:text-sm">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ContactPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex min-h-screen w-full items-end max-sm:min-h-0 max-sm:items-stretch max-sm:py-4">
      <div className="flex min-h-[70vh] w-full items-center justify-center rounded-t-[100px] bg-foreground max-sm:min-h-0 max-sm:flex-col max-sm:items-stretch max-sm:rounded-t-[40px] max-sm:gap-8 max-sm:py-10">

        
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="flex w-[60vw] flex-col gap-10 px-14 py-12 max-sm:w-full max-sm:gap-7 max-sm:px-5 max-sm:py-3"
        >
          <div className="flex flex-col gap-4 max-sm:gap-3">
            <motion.h1
              variants={fadeUp}
              className="text-8xl font-extrabold leading-[0.95] tracking-tight text-background max-sm:text-6xl"
            >
              Say <br /> hello.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg text-chart-5 max-sm:text-sm max-sm:leading-relaxed"
            >
              Write to{" "}
              <span className="font-bold text-chart-2">
                hello@fluentpath.com
              </span>{" "}
              or use the form.
              <br className="max-sm:hidden" />
              You might find your answer below first.
            </motion.p>
          </div>

          <div className="flex max-w-2xl flex-col gap-3 max-sm:gap-3">
            {items.map((item, i) => (
              <FaqItem
                key={item.title}
                id={`faq-${i}`}
                item={item}
                open={openIndex === i}
                onToggle={() =>
                  setOpenIndex(openIndex === i ? null : i)
                }
              />
            ))}
          </div>
        </motion.div>

        <ContactForm />
      </div>
    </div>
  );
}
