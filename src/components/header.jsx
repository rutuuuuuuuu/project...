export const Header = () => {
  return (
    <div className="flex gap-30 bg-[#FDF9F1F2] border-[#ECE8E0] border justify-between p-6">
      <h1 className="text-black text-2xl">The Monograph</h1>
      <div className="text-gray-600 flex gap-10">
        <p>ESSAYS</p>
        <p>ARCHIVE</p>
        <p>ABOUT</p>
        <p>NEWSLETTER</p>
        <p>SEARCH</p>
      </div>
      <p className="text-gray-600 flex gap-10">ACCOUNT</p>
    </div>
  );
};
export const HeroTitle = () => {
  return (
    <div className="bg-[#ECE8E0] text-[#444748] flex justify-between border-b p-6">
      <p>VOLUME IV — ISSUE 18 — AUTUMN INQUIRIES</p>
      <p>“Written with clarity, designed with restraint.”</p>
    </div>
  );
};
export const HeroSection = () => {
  return (
    <div className="text-black flex justify-between p-10 gap-16">
      <div className="flex gap-10 flex-col">
        <div className="flex">
          <p className="text-[#A04028]">ARCHITECTURE & THOUGHT</p>
          <p> — LEAD ESSAY </p>
        </div>
        <div className="">
          <h1 className="text-6xl font-thin mb-10">
            The Quiet Architecture of Solitude: Designing Spaces for
            Contemplation
          </h1>
          <p>
            An exploration of how intentional silence, daylight, and unadorned
            surfaces shape our capacity for deep reflection in an increasingly
            noisy world.
          </p>
        </div>
        <div className="flex">
          <p>JULIAN VANCE  ·  OCT 14, 2024  ·  7 MIN READ</p>
          <p>READ ESSAY</p>
        </div>
      </div>
      <div>
        <img
          className="w-full h-[570px] object-cover"
          src="https://assets.wfcdn.com/im/50475204/resize-h800-w800%5Ecompr-r85/4127/412707543/Landers+Solid+Coffee+Table.jpg"
          alt=""
        />
        <p>Plate I. — Sanctuary of Saint-Pierre, Firminy.</p>
      </div>
    </div>
  );
};
