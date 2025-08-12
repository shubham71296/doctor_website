import type { MenuItemProp } from "../components/Navbar";

export const userNavMenu: MenuItemProp[] = [
  { id: "home", label: "Home", type: "scroll" },
  { id: "home-services", label: "Services", type: "scroll" },
  { id: "/user/about", label: "About Us", type: "route" },
  { id: "/user/contact", label: "Contact", type: "route" },
];
