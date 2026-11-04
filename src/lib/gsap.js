import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Registo único dos plugins (ver skills gsap-react / gsap-scrolltrigger).
gsap.registerPlugin(useGSAP, ScrollTrigger);

export const NO_REDUCED_MOTION = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
