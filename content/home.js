/*
  HOME page sections: hero, trust bar, journey (0 to 100), showcase, process, why-us, CTA band.
*/
window.CONTENT = window.CONTENT || {};
CONTENT.home = {
  hero: {
    title: "Websites and software that *bring you customers.*",
    lede: "{company} builds business websites and custom software, and keeps them running after launch. See a free sample of your website first. Pay only when you like it.",
    primaryCta: { label: "Get a free sample", href: "contact.html" },
    secondaryCta: { label: "See our work", href: "work.html" },
    chips: ["websites", "crm-erp", "maintenance"], // service ids
    /* Hero visual:
       { type: "stack" }  -> website + dashboard + app preview (default)
       { type: "image", src: "assets/img/hero.jpg" }
       { type: "video", src: "assets/video/hero.mp4", poster: "assets/img/hero.jpg" } */
    media: { type: "stack" }
  },

  trust: {
    items: [
      { value: "{exp}+ years", label: "building production software" },
      { value: "Free sample", label: "before you pay anything" },
      { value: "Fixed quote", label: "in writing, within 48 hours" },
            { value: "India + 5 regions", label: "pricing in your currency" }
    ]
  },

  /* Home ke 3 pillars (services section, data-only="home"). Baaki services sirf services page pe. */
  pillars: {
    heading: "What we do",
    intro: "Three things, done properly. Everything else we offer is on the services page.",
    items: [
      { id: "websites", name: "Business websites", short: "Mobile-first websites with WhatsApp, call and enquiry buttons. See a free sample of yours before you pay." },
      { id: "crm-erp", name: "Custom software & CRM", short: "Lead tracking, billing, HR, portals and dashboards built around how your business works.", link: "service.html?id=crm-erp" },
      { id: "maintenance", name: "Maintenance & AMC", short: "Hosting, backups, security and small changes handled, so your site and software keep running." }
    ],
    allLabel: "See all services"
  },

  /* Founder block. photo: "assets/img/ashish.jpg" daaloge to initials ki jagah photo dikhegi. */
  founder: {
    kicker: "Meet the engineer",
    places: "Mohali & Faridabad",
    text: "4+ years building banking, government and high-traffic ticketing systems. You talk directly to the person who builds your project, with no sales layer in between.",
    stack: ["ASP.NET Core", "React / Next.js", "SQL Server", "PostgreSQL"],
    linkedin: "https://linkedin.com/in/theraiashish",
    photo: ""
  },

  journey: {
    heading: "From zero to a business that runs online",
    intro: "Start at any stage. Every layer connects to the next — your website feeds your CRM, your CRM feeds your marketing.",
    stages: [
      { name: "Plan & brand", text: "Strategy call, brand identity and screens you can click through before building.", services: ["ui-ux", "branding"] },
      { name: "Build", text: "Website, app or software — built by engineers, shown to you every week.", services: ["websites", "mobile-apps", "custom-software", "ecommerce"] },
      { name: "Launch", text: "Domain, hosting, Google profile, app store listings. Live, fast and secure.", services: ["maintenance"] },
      { name: "Grow", text: "SEO, ads, social and creators that bring measurable leads.", services: ["seo", "performance-marketing", "influencer-marketing"] },
      { name: "Scale", text: "CRM and ERP to handle the volume, and talent when you need more hands.", services: ["crm-erp", "saas-mvp", "hire-talent"] }
    ]
  },

  showcase: {
    heading: "Pick your business. Open a live sample.",
    intro: "Working sample websites built for real kinds of businesses. Open one live on your phone.",
    picks: ["aranya-residency", "kesar-valley-school", "skybridge-ielts", "clinic-kit", "inkline-prints", "smilecraft-dental", "vector-classes", "aravali-homes"] // portfolio ids (sirf live samples)
  },

  process: {
    heading: "How a project runs",
    intro: "You see real progress every week — and a fixed quote before anything starts.",
    steps: [
      { title: "Free discovery call", text: "20 minutes on call or WhatsApp. We understand your business, customers and goals." },
      { title: "Free sample & fixed quote", text: "A working sample of your website and a written price within 48 hours. Pay only if you like it." },
      { title: "Build with weekly demos", text: "A live preview link from week one. You review, we refine." },
      { title: "Launch & grow", text: "Go live, train your team, then SEO, marketing and support as you need." }
    ]
  },

  why: {
    heading: "Why businesses choose {company}",
    items: [
      { icon: "software", title: "Engineers, not resellers", text: "The people who quote your project are the people who build it — on ASP.NET Core, React/Next.js, SQL Server and PostgreSQL." },
      { icon: "lock", title: "You own everything", text: "Code, domain, data and accounts are in your name. No lock-in." },
      { icon: "chart", title: "Built to grow", text: "Every website is ready for SEO, CRM and marketing — so you never rebuild from scratch." },
      { icon: "clock", title: "Fixed quotes, weekly demos", text: "Price agreed upfront. Progress you can click every week." },
      { icon: "globe", title: "Founder-led, in your time zone", text: "You talk directly to the engineer building your project — on calls that fit India, the UK, Canada, the US, the Gulf or Australia." },
      { icon: "shield", title: "Support after launch", text: "Hosting, backups, security and changes handled on a simple monthly plan." }
    ]
  },

  cta: {
    title: "Tell us what you want to build",
    text: "Free consultation and a fixed quote within 48 hours.",
    primary: { label: "Get a free quote", href: "contact.html" },
    whatsapp: "Chat on WhatsApp"
  }
};
