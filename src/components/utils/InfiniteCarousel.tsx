"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";

// Register the Draggable plugin into our cultivation sect's registry
gsap.registerPlugin(Draggable);

const items = [
  { id: 1, title: "Next.js App Router", bg: "bg-blue-600" },
  { id: 2, title: "Tailwind CSS v4", bg: "bg-cyan-600" },
  { id: 3, title: "GSAP Animation Engine", bg: "bg-green-600" },
  { id: 4, title: "TypeScript Architecture", bg: "bg-indigo-600" },
  { id: 5, title: "Headless Performance", bg: "bg-purple-600" },
  { id: 6, title: "Seamless Motion", bg: "bg-rose-600" },
];

export default function InfiniteCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const cards = gsap.utils.toArray<HTMLElement>(".carousel-card", track);
      
      // ==========================================
      // 1. MEASURING THE DAO DOMAIN (singleSetWidth)
      // ==========================================
      // Before activating the array, GSAP measures the exact physical 
      // length of ONE original set of cards (including gaps). This 
      // boundary is critical for our spatial teleportation loop.
      let singleSetWidth = 0;
      cards.slice(0, items.length).forEach((card) => {
        const style = window.getComputedStyle(card);
        const marginRight = parseFloat(style.marginRight) || 0;
        const marginLeft = parseFloat(style.marginLeft) || 0;
        singleSetWidth += card.offsetWidth + marginLeft + marginRight;
      });
      singleSetWidth += 24 * items.length; // Accounting for Tailwind gap-6 (24px)

      // ==========================================
      // 2. THE ENDLESS CIRCULATION ART (autoTween)
      // ==========================================
      // This is a passive cultivation technique that continuously pushes 
      // the track to the left over 25 seconds. repeat: -1 makes it run forever.
      const autoTween = gsap.to(track, {
        x: `-=${singleSetWidth}`,
        duration: 25,
        ease: "none", // Linear flow; no sudden acceleration/deceleration
        repeat: -1,
        modifiers: {
          // ==========================================
          // 3. SPATIAL TELEPORTATION TALISMAN (Modifiers)
          // ==========================================
          // Once the track travels past the width of one full set, the 
          // modulo operator (%) acts as a teleportation talisman, instantly 
          // snapping x back to 0px invisibly because our Phantom Clones match!
          x: gsap.utils.unitize((x) => parseFloat(x) % singleSetWidth),
        },
      });

      // Variables to track our swipe velocity in real time
      let lastX = 0;
      let lastTime = 0;
      let velocity = 0;

      // ==========================================
      // 4. SEIZING CONTROL (Draggable & Momentum Swing)
      // ==========================================
      const draggable = Draggable.create(track, {
        type: "x", // Restrict movement strictly to horizontal axis
        
        onPress() {
          // The instant your palm touches the array, pause passive circulation
          // and kill any lingering throw animations from a previous swipe.
          autoTween.pause();
          gsap.killTweensOf(track);
          lastX = this.x;
          lastTime = Date.now();
          velocity = 0;
        },

        onDrag() {
          const now = Date.now();
          const dt = now - lastTime;
          
          if (dt > 0) {
            // Calculate pixel movement speed per millisecond (Sensing Palm Force)
            const dx = this.x - lastX;
            velocity = dx / dt;
            lastX = this.x;
            lastTime = now;
          }

          // Keep drag bounded within the seamless loop using wrap
          gsap.set(track, {
            x: gsap.utils.wrap(0, -singleSetWidth, this.x),
          });
        },

        onRelease() {
          // Convert raw swipe speed into extra throw distance (Fling Momentum)
          const throwDistance = velocity * 400; 
          const targetX = this.x + throwDistance;

          // ==========================================
          // 5. THE MOMENTUM SWING & QI EXHAUSTION
          // ==========================================
          // power3.out creates a deceleration glide: bursts forward fast from 
          // your palm strike, then smoothly loses steam to air friction like a pendulum.
          gsap.to(track, {
            x: targetX,
            duration: 1.4, // How long the glide lasts before stopping
            ease: "power3.out", 
            onUpdate: function () {
              const currentX = gsap.getProperty(track, "x") as number;
              // Keep wrapping coordinates during the glide so it never hits a wall
              gsap.set(track, {
                x: gsap.utils.wrap(0, -singleSetWidth, currentX),
              });
            },
            onComplete: () => {
              // ==========================================
              // 6. RESYNCHRONIZING THE PASSIVE TIMELINE
              // ==========================================
              // Once the swing stops, calculate exact landing spot, match 
              // autoTween's progress to it, and let the passive circulation resume!
              const currentX = gsap.getProperty(track, "x") as number;
              const progress = Math.abs(currentX) / singleSetWidth;
              autoTween.progress(progress);
              autoTween.play();
            },
          });
        },
      })[0];

      // ==========================================
      // 7. PREVENTING QI DEVIATION (Cleanup)
      // ==========================================
      // When the component unmounts, this cleanly removes the timeline 
      // and draggable bindings to prevent memory leaks in React.
      return () => {
        autoTween.kill();
        draggable?.kill();
      };
    },
    // SPATIAL ISOLATION BARRIER: Forces GSAP to only affect this container
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden py-10 cursor-grab active:cursor-grabbing select-none bg-zinc-950"
    >
      <div ref={trackRef} className="flex gap-6 w-max pl-6">
        {/* 
          PHANTOM CLONE TECHNIQUE:
          We duplicate the array twice ([...items, ...items]). As the first set 
          moves off-screen, the second clone is already there, making the 
          teleportation reset 100% invisible to mortal eyes.
        */}
        {[...items, ...items].map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className={`carousel-card w-[320px] h-[200px] rounded-2xl ${item.bg} p-6 flex flex-col justify-between text-white shadow-2xl flex-shrink-0 transition-transform duration-300 hover:scale-[1.02]`}
          >
            <div className="flex justify-between items-center">
              <span className="text-xs uppercase tracking-widest font-semibold px-2.5 py-1 bg-black/20 rounded-full">
                Card #{item.id}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-sm opacity-90 mt-1">
                Flick quickly to test momentum throw!
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}