export const company = {
  name: "SHREE LEELA",
  business: "Engineering Construction & Works",
  location: "Khandwa, Madhya Pradesh, India",
  phone: "7415342438",
  phoneInternational: "917415342438",
  experienceYears: 10,
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const leadership = [
  { name: "Shakti Chawda", role: "Senior Engineer & Director" },
  { name: "Piyush Tare", role: "Engineer & Contractor" },
  { name: "Kaushal Paliwal", role: "Engineer & Contractor" },
] as const;

export const services = [
  {
    number: "01",
    title: "Capacitor Bank Erection",
    description:
      "Erection, commissioning, supervision and monitoring for capacitor bank installations.",
    icon: "capacitor",
  },
  {
    number: "02",
    title: "33/11 kV Substation Commissioning",
    description:
      "Commissioning support for 33/11 kV substations and associated electrical systems.",
    icon: "substation",
  },
  {
    number: "03",
    title: "33 kV & 11 kV Line Erection",
    description:
      "Erection and stringing services for 33 kV and 11 kV electrical lines.",
    icon: "line",
  },
  {
    number: "04",
    title: "Underground Railway Crossing",
    description:
      "Underground crossing works for electrical infrastructure at railway corridors.",
    icon: "railway",
  },
  {
    number: "05",
    title: "Highway Crossing with HDD",
    description:
      "Highway crossing works using horizontal directional drilling (HDD) machinery.",
    icon: "hdd",
  },
] as const;
