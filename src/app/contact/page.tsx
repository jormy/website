"use client";

import { FaDiscord } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { Roboto_Mono } from "next/font/google";
import AsciiLogo from "@/components/AsciiLogo";

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400"],
});

type ContactLinkProps = {
  icon: React.ReactNode;
  href: string;
  children: React.ReactNode;
};

function ContactLink({ icon, href, children }: ContactLinkProps) {
  return (
    <div className="hover:text-black-300 group flex items-center gap-2.5 transition">
      {icon}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group-hover:text-black-300 relative w-fit transition after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100"
      >
        {children}
      </a>
    </div>
  );
}

function Contact() {
  return (
    <>
      <div className="flex flex-col items-center justify-between gap-10 sm:flex-row">
        <div className="flex flex-col gap-3">
          <h1 className="text-black-50 text-6xl font-semibold tracking-tight sm:text-7xl">
            contact
          </h1>
          <h2 className="mb-5 text-xl">hmu 🤙</h2>
          <div
            className={`text-black-400 flex flex-col gap-3 ${robotoMono.className} text-lg`}
          >
            <ContactLink
              icon={<IoMail className="mr-2 inline-block text-2xl" />}
              href="mailto:madebyjorm@gmail.com"
            >
              madebyjorm@gmail.com
            </ContactLink>
            <ContactLink
              icon={<FaDiscord className="mr-2 inline-block text-2xl" />}
              href="https://discordapp.com/users/743010360340250725"
            >
              @jormers
            </ContactLink>
          </div>
        </div>
        <AsciiLogo />
      </div>
    </>
  );
}
export default Contact;
