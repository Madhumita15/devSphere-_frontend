
import React from "react";
import Link from "next/link";
import {
  Orbit,
  ArrowUpRight,
  Mail,
  ArrowUp,
} from "lucide-react";
import Image from "next/image";

const Footer = () => {
  const footerLinks = [
    {
      title: "Platform",
      links: [
        { label: "About", href: "#about" },
        { label: "Features", href: "#features" },
        { label: "Workflow", href: "#workflow" },
        { label: "Roles", href: "#roles" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Task Management", href: "#task-management" },
        { label: "Bug Tracking", href: "#bug-tracking" },
        { label: "Get Started", href: "/register" },
        { label: "Login", href: "/login" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8">
        <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              {/* <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white"> */}
                <Image height={30} width={30} src={"/images/logo.png"} alt="logo"/>
              {/* </div> */}
              <span className="text-xl font-bold">
                Dev<span className="text-indigo-500">Sphere+</span>
              </span>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">
              A centralized project management platform designed to
              organize organizations, teams, projects, tasks, and bug
              tracking in one connected development workflow.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="#home"
                aria-label="Back to home"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition hover:border-indigo-500 hover:text-indigo-500"
              >
                <ArrowUp size={18} />
              </a>
              <a
                href="mailto:contact@devsphere.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition hover:border-indigo-500 hover:text-indigo-500"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* FOOTER LINKS */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-sm font-bold">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("#") ? (
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground transition hover:text-indigo-500"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition hover:text-indigo-500"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-border pt-7 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} DevSphere. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 transition hover:text-indigo-500"
          >
            Back to top <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
