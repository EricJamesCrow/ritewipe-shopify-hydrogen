import React from 'react';

interface TeamMember {
  name: string;
  title: string;
  imageUrl: string;
  popupId?: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Laura Jacob',
    title: 'Director of Regional Accounts | Northeast',
    imageUrl: '/images/team/laura-jacob.webp',
    popupId: 'popmake-1685',
  },
  {
    name: 'Nolan Wilson',
    title: 'Director of Regional Accounts | Pacific West',
    imageUrl: '/images/team/nolan-wilson-no-bg.webp',
    popupId: 'popmake-1784',
  },
  {
    name: 'Doug Mayer',
    title: 'Director of Infection Prevention | Southeast',
    imageUrl: '/images/team/ritewipe-portrait-doug-brown-suit.webp',
    popupId: 'popmake-1787',
  },
  {
    name: 'Matt Baker',
    title: 'Global Sales | Midwest',
    imageUrl: '/images/team/ritewipe-portrait-matt-1.webp',
    popupId: 'popmake-1789',
  },
];

export default function MeetOurTeam() {
  return (
    <section className="w-full py-16 px-5 max-w-[1200px] mx-auto">
      <h2 className="text-5xl text-center mb-16 font-light tracking-wider text-[#0047bb] uppercase font-montserrat">
        MEET OUR TEAM
      </h2>
      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className={`team-card ${member.popupId || ''} relative rounded-[20px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-150 hover:scale-[1.03] cursor-pointer`}
            style={{
              aspectRatio: '3000 / 4494',
              backgroundImage: `linear-gradient(0deg, #0047bb -15%, rgba(0, 0, 0, 0) 35%), url('${member.imageUrl}')`,
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col">
              <span className="text-white text-xl font-bold mb-1 drop-shadow-md">
                {member.name}
              </span>
              <span className="text-white text-sm drop-shadow-md">
                {member.title}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Learn More Button */}
      <div className="mt-16 text-center">
        <a
          href="/contact"
          className="inline-block bg-[#0047bb] text-white px-12 py-4 rounded-lg text-lg font-semibold uppercase tracking-wider hover:bg-[#002f5f] transition-colors duration-300 shadow-lg hover:shadow-xl"
        >
          LEARN MORE
        </a>
      </div>
    </section>
  );
}