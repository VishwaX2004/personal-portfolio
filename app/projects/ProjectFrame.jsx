import Header from "../Header.jsx";
import Footer from "../Footer.jsx";

export default function ProjectFrame({ profile, online, children }) {
  return (
    <div id="top" className="flex min-h-svh flex-col">
      <Header name={profile.name} projects />
      <main className="mx-auto w-[min(87%,1360px)] max-lg:w-[92%] grow pt-[calc(var(--header-height)_+_clamp(28px,4vw,64px))] pb-[clamp(44px,6vw,96px)]">
        {children}
      </main>
      <Footer profile={profile} online={online} projects />
    </div>
  );
}
