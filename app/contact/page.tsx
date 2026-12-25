import SiteHeader from "../components/SiteHeader";

export default function ContactPage() {
  return (
    <main>
      <SiteHeader active="contact" />

      <section className="contactPage shell">
        <h1>Join our Discord server!</h1>
        <p>
          Join our discord server for updates, help, and information. If you need help with a purchase
          or wish to pay with Robux, you can contact <strong>ryukumasasuke</strong> or <strong>ryukumanaruto</strong> there!
        </p>
        <a className="discordButton" href="https://discord.gg/4QQ32n882" target="_blank" rel="noopener noreferrer">
          Join our server
        </a>
      </section>
    </main>
  );
}
