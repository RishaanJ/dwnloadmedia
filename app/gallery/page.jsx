"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";


export default function GalleryPage() {
  const [selected, setSelected] = useState(null);

  const designs = [
    {
      id: 1,
      title: "design is everything.",
      date: "November 7th, 2025",
      desc: "design is the reason we trust everything..",
      src: "/designs/designiseverything.png",
    },
    {
      id: 2,
      title: "what's the upside?",
      date: "October 24th, 2025",
      desc: "its easy when we are down to question the good side of things",
      src: "/designs/whatstheupside.png",
    },
    {
      id: 3,
      title: "be the grass.",
      date: "October 15th, 2025",
      desc: "even if you are stepped on, you can still grow back stronger.",
      src: "/designs/bethegrass.png",
    }
    // add more designs here
  ];

  return (
    <main
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "#0a0a0a",
        backgroundImage: "url('/noise_bg.png')",
        backgroundRepeat: "repeat",
        color: "#fff",
        fontFamily: "monospace",
      }}
    >
      {/* logo */}
      <div
        style={{
          marginTop: "40px",
          marginBottom: "40px",
          marginLeft: "60px",
          textAlign: "left",
        }}
      >
        <Link href="/" style={{ display: "inline-block" }}>
          <Image
            src="/logo2.png"
            alt="DWNLOAD MEDIA"
            width={220}
            height={60}
            style={{
              imageRendering: "pixelated",
              filter: "contrast(1.1)",
              cursor: "pointer",
            }}
          />
        </Link>
      </div>

      {/* gallery grid */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "12px",
          width: "90%",
          maxWidth: "1000px",
          margin: "0 auto 80px auto",
        }}
      >
        {designs.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelected(item)}
            style={{
              backgroundColor: "#111",
              aspectRatio: "8.5 / 11",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #222",
              cursor: "pointer",
              transition: "0.2s",
            }}
            className="hover:scale-[1.02]"
          >
            <Image
              src={item.src}
              alt={item.title}
              width={300}
              height={400}
              style={{
                objectFit: "cover",
                width: "100%",
                height: "100%",
              }}
            />
          </div>
        ))}
      </section>

      {/* modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
            cursor: "pointer",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#0f0f0f",
              border: "1px solid #333",
              borderRadius: "8px",
              padding: "20px",
              maxWidth: "800px",
              width: "90%",
              maxHeight: "90%",
              overflowY: "auto",
              textAlign: "center",
            }}
          >
            <Image
              src={selected.src}
              alt={selected.title}
              width={700}
              height={900}
              style={{
                objectFit: "contain",
                width: "100%",
                height: "auto",
                marginBottom: "20px",
              }}
            />
            <h2 style={{ fontSize: "18px", marginBottom: "4px" }}>
              {selected.title}
            </h2>
            <p style={{ fontSize: "13px", color: "#888" }}>{selected.date}</p>
            <p
              style={{
                fontSize: "14px",
                color: "#ccc",
                marginTop: "10px",
                lineHeight: "1.6",
              }}
            >
              {selected.desc}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
