import profile from "./profile";

/**
 * All social and contact links in one place.
 * Split by priority so recruiter-relevant links stay prominent.
 */
const socials = [
  {
    id: "github",
    priority: "primary",
    label: "GitHub",
    handle: "BimelsHabtamu",
    url: profile.contact.githubUrl,
    color: "#ffffff",
  },
  {
    id: "linkedin",
    priority: "primary",
    label: "LinkedIn",
    handle: "bimels-habtamu",
    url: profile.contact.linkedinUrl,
    color: "#0a66c2",
  },
  {
    id: "email",
    priority: "primary",
    label: "Email",
    handle: profile.contact.email,
    url: `mailto:${profile.contact.email}`,
    color: "#ea4335",
  },
  {
    id: "telegram",
    priority: "primary",
    label: "Telegram",
    handle: profile.contact.telegramHandle,
    url: profile.contact.telegramUrl,
    color: "#229ed9",
  },
  {
    id: "whatsapp",
    priority: "secondary",
    label: "WhatsApp",
    handle: profile.contact.phone,
    url: "https://wa.me/251929854361",
    color: "#25d366",
  },
  {
    id: "x",
    priority: "secondary",
    label: "X (Twitter)",
    handle: "@bime2127",
    url: "https://x.com/bime2127",
    color: "#ffffff",
  },
  {
    id: "instagram",
    priority: "secondary",
    label: "Instagram",
    handle: "@bimuman21",
    url: "https://instagram.com/bimuman21",
    color: "#e1306c",
  },
  {
    id: "facebook",
    priority: "secondary",
    label: "Facebook",
    handle: "Bimels Habtamu",
    url: "https://web.facebook.com/profile.php?id=61590641965651",
    color: "#1877f2",
  },
  {
    id: "youtube",
    priority: "secondary",
    label: "YouTube",
    handle: "@Bimu-h6v",
    url: "https://www.youtube.com/@Bimu-h6v",
    color: "#ff0000",
  },
];

export const primarySocials = socials.filter((s) => s.priority === "primary");
export const secondarySocials = socials.filter((s) => s.priority === "secondary");
export default socials;
