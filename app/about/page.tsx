"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <main style={{ padding: 24, fontFamily: "serif", fontWeight: 400 }}>
      <div style={{ maxWidth: 820 }}>
        {/* title */}
        <h1 style={{ fontSize: 36, marginBottom: 8, fontWeight: 500 }}>Rishaan</h1>

        {/* quick intro / lead */}
        <p style={{ marginTop: 0, marginBottom: 18 }}>
          I’m Rishaan, a 15-year-old designer and developer from the Bay Area,
          California. I run <em>DWNLOAD MEDIA</em>, a digital design outlet focused
          on grunge, weirdcore, and experimental visuals. I love mixing design and
          tech, finding that balance between chaos and structure.
        </p>

        <hr />

        {/* sections */}
        <section style={{ marginTop: 18 }}>
          <h2 style={{ fontSize: 20, marginBottom: 6, fontWeight: 500 }}>Early life</h2>
          <p style={{ marginTop: 0 }}>
            I grew up in San Francisco and started coding when I was 9. I began
            with small websites and basic scripts before diving into full-stack
            projects, app development, and AI. Over time, I started seeing code
            as a creative tool, not just something technical.
          </p>
        </section>

        <section style={{ marginTop: 18 }}>
          <h2 style={{ fontSize: 20, marginBottom: 6, fontWeight: 500 }}>Career</h2>
          <p style={{ marginTop: 0 }}>
            I’ve worked across multiple areas of development: backend, frontend,
            app creation, and artificial intelligence. I like building things
            that feel alive — tools, platforms, and designs that make people
            feel something. I’ve also competed in a lot of hackathons.
          </p>
        </section>

        <section style={{ marginTop: 18 }}>
          <h2 style={{ fontSize: 20, marginBottom: 6, fontWeight: 500 }}>Design early life</h2>
          <p style={{ marginTop: 0 }}>
            I started designing things by spamming free 1 week trials on Creative
            Cloud and learning a new app every day, but Photoshop was the thing
            I loved the most because of the amount of features and style. I
            watched a lot of YouTube videos trying different styles, then
            combined them to create something new.
          </p>
        </section>

        <section style={{ marginTop: 18 }}>
          <h2 style={{ fontSize: 20, marginBottom: 6, fontWeight: 500 }}>DWNLOAD MEDIA</h2>
          <p style={{ marginTop: 0 }}>
            In October 2025, I started <em>DWNLOAD MEDIA</em> as a place to post
            my digital art and visuals. It’s heavily inspired by grunge internet
            culture with broken textures, distorted typography, old web layouts,
            and that eerie aesthetic of early 2000s websites. It’s my creative
            outlet where I experiment and make stuff that doesn’t need to be
            perfect.
          </p>
        </section>

        <section style={{ marginTop: 18 }}>
          <h2 style={{ fontSize: 20, marginBottom: 6, fontWeight: 500 }}>Design style</h2>
          <p style={{ marginTop: 0 }}>
            My design style leans into imperfection — grunge, glitchy, raw, and
            emotional. I take influence from Y2K web design, analog textures,
            and experimental typography. I like visuals that make people stop
            for a second, the kind that feel slightly uncomfortable but still
            intriguing.
          </p>
        </section>

        <section style={{ marginTop: 18 }}>
          <h2 style={{ fontSize: 20, marginBottom: 6, fontWeight: 500 }}>Personal life</h2>
          <p style={{ marginTop: 0 }}>
            When I’m not designing or coding, I’m probably in my room, taking
            photos, or just brainstorming random ideas. I like learning new
            tech, exploring weird internet subcultures, and finding ways to
            connect design, emotion, and code.
          </p>
        </section>

        <hr style={{ marginTop: 22 }} />

        <p style={{ fontSize: 13, color: "#333", marginTop: 10 }}>
          <Link href="/" style={{ color: "blue", textDecoration: "underline" }}>
            ← back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
