import { useRef } from "react";
import "./tilt-card.css";

// Cartão com profundidade: bisel e sombras em camadas, inclinação 3D e brilho que seguem o rato.
// O movimento só existe com rato (não em ecrãs tácteis) e é anulado com "reduzir movimento".
export default function TiltCard({ tone = "light", className = "", children }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--tilt-rx", `${((0.5 - y) * 9).toFixed(2)}deg`);
    el.style.setProperty("--tilt-ry", `${((x - 0.5) * 11).toFixed(2)}deg`);
    el.style.setProperty("--tilt-gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--tilt-gy", `${(y * 100).toFixed(1)}%`);
    el.dataset.active = "true";
  };

  const handleLeave = () => {
    const el = ref.current;
    el.style.setProperty("--tilt-rx", "0deg");
    el.style.setProperty("--tilt-ry", "0deg");
    delete el.dataset.active;
  };

  return (
    <div ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave} className={`tilt-card tilt-card--${tone} ${className}`}>
      {children}
    </div>
  );
}
