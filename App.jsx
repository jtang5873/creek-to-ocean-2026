import React, { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  ChevronRight,
  Droplets,
  Globe2,
  HeartHandshake,
  MapPin,
  Recycle,
  Route,
  Ruler,
  Scale,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Waves,
} from "lucide-react";

const pages = [
  { id: "creek", label: "Creek to Ocean" },
  { id: "impact", label: "Impact" },
  { id: "gallery", label: "Gallery" },
];

const impactData = {
  2026: {
    year: "2026 National River Cleanup Day",
    role: "Site Coordinator / Cleanup Leader",
    site: "Site #8: Saratoga Creek, Santa Clara",
    volunteers: 13,
    distanceMiles: 0.5,
    trashWeight: 620,
    rank: "3 / 47",
    rankLabel: "Ranked 3rd out of 47 cleanup sites by trash weight collected",
    summary:
      "In 2026, I returned as a Site Coordinator and helped lead 13 volunteers at Site #8, cleaning 0.5 miles of Saratoga Creek and collecting 620 pounds of trash.",
  },
  2025: {
    year: "2025 California Coastal Cleanup Day",
    role: "Site Coordinator / Cleanup Leader",
    site: "Site #20: Saratoga Creek, Santa Clara",
    volunteers: 9,
    distanceMiles: 0.5,
    trashWeight: 750,
    rank: "8 / 56",
    rankLabel: "Ranked 8th out of 56 cleanup sites by trash weight collected",
    summary:
      "In 2025, I became a Site Coordinator for Site #20 at Saratoga Creek, coordinating 9 volunteers, cleaning 0.5 miles, and helping collect 750 pounds of trash.",
  },
};

const creekJourney = [
  {
    title: "Streets & Trails",
    icon: Route,
    detail:
      "Trash often starts as something small and ordinary: a wrapper, bottle, broken toy, or piece of plastic left near a trail or road.",
  },
  {
    title: "Storm Drains",
    icon: Droplets,
    detail:
      "Wind and rain can move litter into storm drains, where it can enter local waterways without passing through a treatment plant.",
  },
  {
    title: "Saratoga Creek",
    icon: MapPin,
    detail:
      "This is where my story begins. By cleaning Saratoga Creek, our team removes litter before it moves farther downstream.",
  },
  {
    title: "Bay Watershed",
    icon: Globe2,
    detail:
      "Local creeks connect to larger watershed systems. A small cleanup site can still be part of a much larger water story.",
  },
  {
    title: "Our Ocean",
    icon: Waves,
    detail:
      "Protecting the ocean does not only happen at the beach. It can begin upstream, in the waterway closest to home.",
  },
];

const timeline = [
  {
    year: "Before 2025",
    title: "Started as a cleanup volunteer",
    description:
      "I first joined creek and river cleanups as a volunteer, learning how local communities protect public spaces and waterways.",
  },
  {
    year: "2025",
    title: "Became a Site Coordinator",
    description:
      "I led Site #20 at Saratoga Creek for California Coastal Cleanup Day, coordinating 9 volunteers and helping collect 750 pounds of trash.",
  },
  {
    year: "2026",
    title: "Returned to lead again",
    description:
      "I led Site #8 at Saratoga Creek for National River Cleanup Day, coordinating 13 volunteers and helping collect 620 pounds of trash.",
  },
];

const trashLessons = [
  {
    item: "Fake alligator",
    lesson:
      "This reported item made the cleanup day memorable, but it also showed how unexpected objects can end up in places meant for water and wildlife.",
  },
  {
    item: "Lawnmower",
    lesson:
      "Large objects reminded me that pollution is not only plastic bags. Heavy waste can damage habitats and make cleanup harder.",
  },
  {
    item: "Purple leopard-print guitar",
    lesson:
      "This item made pollution feel personal. Every object has a human story before it becomes environmental harm.",
  },
  {
    item: "Car parts & battery",
    lesson:
      "Metal and battery waste can be especially harmful because it may introduce chemicals and long-lasting debris into waterways.",
  },
  {
    item: "Broken toys",
    lesson:
      "Toys reminded me that everyday choices at home can eventually become part of a creek, bay, or ocean story.",
  },
];

const photos = [
  {
    src: "/images/cleanup/cleanup-2026-site8-team.jpg",
    title: "2026 Site #8 cleanup team",
    caption:
      "The 2026 National River Cleanup Day team at Site #8: Saratoga Creek, Santa Clara.",
    tag: "2026 Site #8",
  },
  {
    src: "/images/cleanup/cleanup-2025-site20-team.jpg",
    title: "2025 Site #20 team photo after the cleanup",
    caption:
      "Corrected description: this photo is from 2025, not 2026. Volunteers gathered beside the trash collected at Site #20: Saratoga Creek, Santa Clara.",
    tag: "2025 Site #20",
  },
  {
    src: "/images/cleanup/cleanup-2025-site20-result.jpg",
    title: "2025 Site #20 leadership and results",
    caption:
      "A 2025 California Coastal Cleanup Day photo showing volunteers, collected trash, and cleanup leadership at Saratoga Creek.",
    tag: "2025 Leadership",
  },
  {
    src: "/images/cleanup/cleanup-2024-volunteer.jpg",
    title: "Before 2025: starting as a volunteer",
    caption:
      "Before becoming a Site Coordinator, I participated as a volunteer and helped remove litter along the creek trail.",
    tag: "Volunteer Start",
  },
  {
    src: "/images/cleanup/cleanup-2026-creek-volunteers.jpg",
    title: "Creek-side cleanup teamwork",
    caption:
      "Volunteers collected litter near the channel while following safety guidelines.",
    tag: "Field Work",
  },
  {
    src: "/images/cleanup/cleanup-2026-channel-cleanup.jpg",
    title: "Cleaning the creek channel",
    caption:
      "Volunteers worked along the concrete channel to remove scattered trash before it could move downstream.",
    tag: "Waterway Action",
  },
];

function StatCard({ icon: Icon, label, value, subtext }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        <Icon size={23} />
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {subtext && <p className="stat-subtext">{subtext}</p>}
    </div>
  );
}

function TimelineCard({ item }) {
  return (
    <article className="timeline-card">
      <span className="timeline-year">{item.year}</span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}

function PhotoCard({ photo, active, onClick }) {
  return (
    <button className={`photo-card ${active ? "active" : ""}`} onClick={onClick}>
      <div className="photo-image-wrap">
        <img src={photo.src} alt={photo.title} className="photo-image" />
        <span className="photo-tag">{photo.tag}</span>
      </div>
      <div className="photo-content">
        <h3>{photo.title}</h3>
        <p>{photo.caption}</p>
      </div>
    </button>
  );
}

function PageIntro({ eyebrow, icon: Icon, title, children }) {
  return (
    <div className="page-intro">
      <div className="mini-pill">
        <Icon size={16} /> {eyebrow}
      </div>
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}

function CreekToOceanPage({ goToPage }) {
  const [activeStep, setActiveStep] = useState(2);
  const [activeTrash, setActiveTrash] = useState(0);

  return (
    <section className="page page-creek">
      <div className="hero">
        <div className="hero-text">
          <div className="pill">
            <Waves size={16} /> 2026 Ocean Awareness Contest · Your Story, Our Ocean
          </div>
          <h1>My Ocean Story Begins at Saratoga Creek.</h1>
          <p className="hero-description">
            I do not live every day beside the ocean, but the creek in my community connects me to it. Through two years of leading cleanup teams at Saratoga Creek, I learned that ocean protection can begin upstream—with gloves, trash bags, student leadership, and a shared responsibility to care for local waterways.
          </p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={() => goToPage("impact")}>
              View Impact <ChevronRight size={17} />
            </button>
            <button className="btn secondary" onClick={() => goToPage("gallery")}>
              Open Gallery <Camera size={17} />
            </button>
          </div>
          <div className="quick-note">
            <ShieldCheck size={20} />
            <span>Core message: protecting the ocean can start far from the shoreline.</span>
          </div>
        </div>

        <div className="featured-photo-card">
          <img src="/images/cleanup/cleanup-2026-site8-team.jpg" alt="2026 Site #8 cleanup team" className="featured-photo" />
          <div className="featured-photo-content">
            <span>2026 Site #8 · Saratoga Creek</span>
            <h2>Local cleanup, ocean meaning.</h2>
            <p>
              Volunteers gathered beside the trash collected at Site #8 after the 2026 National River Cleanup Day.
            </p>
          </div>
        </div>
      </div>

      <section className="section connection-section">
        <div className="section-heading center">
          <div className="mini-pill">
            <Route size={16} /> Creek-to-ocean connection
          </div>
          <h2>One piece of litter can travel farther than we imagine.</h2>
          <p>This interactive path shows why a local creek cleanup belongs in an ocean awareness story.</p>
        </div>

        <div className="journey-card">
          <div className="journey-steps">
            {creekJourney.map((step, index) => {
              const Icon = step.icon;
              return (
                <button
                  className={`journey-step ${activeStep === index ? "active" : ""}`}
                  key={step.title}
                  onClick={() => setActiveStep(index)}
                >
                  <span className="step-icon">
                    <Icon size={20} />
                  </span>
                  <span>{step.title}</span>
                </button>
              );
            })}
          </div>
          <div className="journey-detail">
            <div className="journey-detail-icon">
              {React.createElement(creekJourney[activeStep].icon, { size: 34 })}
            </div>
            <div>
              <h3>{creekJourney[activeStep].title}</h3>
              <p>{creekJourney[activeStep].detail}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section story-grid">
        <article className="story-card large">
          <div className="mini-pill">
            <HeartHandshake size={16} /> Cleanup Day Reflection
          </div>
          <h2>What the Cleanup Day Trash Taught Me</h2>
          <p>
            Across all 47 cleanup sites, volunteers reported unusual items such as a fake alligator, railroad spikes, a lawnmower, a purple leopard-print guitar, a Coca-Cola machine, car parts, a Tesla battery, a ski mask, half a suitcase, bolt cutters, a melted traffic cone, a kayak, half a skateboard, half a scooter, and assorted toys.
          </p>
          <p>
            My Site #8 found some of these items, while others were reported by different cleanup sites. Together, they showed me that pollution is not just an abstract ocean problem. It begins with everyday human choices and can move through creeks, bays, and eventually the ocean.
          </p>
        </article>

        <article className="trash-card">
          <div className="source-note">
            <Sparkles size={18} /> Reported across 47 cleanup sites; Site #8 found some of them.
          </div>
          <div className="trash-buttons">
            {trashLessons.map((trash, index) => (
              <button
                key={trash.item}
                className={activeTrash === index ? "active" : ""}
                onClick={() => setActiveTrash(index)}
              >
                {trash.item}
              </button>
            ))}
          </div>
          <div className="trash-lesson">
            <Sparkles size={28} />
            <h3>{trashLessons[activeTrash].item}</h3>
            <p>{trashLessons[activeTrash].lesson}</p>
          </div>
        </article>
      </section>

      <section className="section final-card compact-final">
        <div className="icon-circle">
          <Waves size={32} />
        </div>
        <div>
          <h2>Start where you are.</h2>
          <p>
            My ocean story did not begin at the shoreline. It began with gloves, trash bags, volunteers, and a creek near my community. This project reminds viewers that protecting the ocean does not always require living beside it. Sometimes, it starts by caring for the waterway closest to home.
          </p>
          <button className="btn primary" onClick={() => goToPage("impact")}>
            See the Cleanup Impact <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </section>
  );
}

function ImpactPage() {
  const [activeYear, setActiveYear] = useState("2026");
  const currentImpact = impactData[activeYear];

  return (
    <section className="page page-impact">
      <section className="section">
        <PageIntro eyebrow="Impact" icon={Scale} title="Protecting the ocean upstream.">
          These numbers show how a local cleanup can become part of a larger ocean story. The project connects measurable action—volunteers, distance, trash weight, and site ranking—with the idea that every waterway leads somewhere.
        </PageIntro>

        <div className="section-heading split-heading impact-heading">
          <div>
            <div className="mini-pill">
              <Scale size={16} /> Cleanup impact summary
            </div>
            <h2>{currentImpact.year}</h2>
            <p>{currentImpact.role}</p>
          </div>
          <div className="toggle-group" aria-label="Choose cleanup year">
            {Object.keys(impactData).map((year) => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={activeYear === year ? "active" : ""}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div className="impact-summary-card">
          <MapPin size={20} />
          <p>
            <strong>{currentImpact.site}</strong> — {currentImpact.summary}
          </p>
        </div>

        <div className="stats-grid">
          <StatCard icon={Users} label="Volunteers led" value={currentImpact.volunteers} subtext="Students and community members worked together." />
          <StatCard icon={Ruler} label="Miles cleaned" value={currentImpact.distanceMiles} subtext="A half-mile section of Saratoga Creek was covered." />
          <StatCard icon={Scale} label="Pounds collected" value={`${currentImpact.trashWeight} lbs`} subtext="Trash removed before it could move farther through the watershed." />
          <StatCard icon={Trophy} label="Site ranking" value={currentImpact.rank} subtext={currentImpact.rankLabel} />
        </div>
      </section>

      <section className="section">
        <div className="section-heading icon-heading">
          <CalendarDays size={30} />
          <div>
            <h2>How my role changed</h2>
            <p>A progression from individual service to organizing and leading cleanup teams.</p>
          </div>
        </div>
        <div className="timeline-grid">
          {timeline.map((item) => (
            <TimelineCard key={item.year} item={item} />
          ))}
        </div>
      </section>

      <section className="section dark-panel">
        <div>
          <div className="mini-pill light">
            <Recycle size={16} /> Two years of site coordination
          </div>
          <h2>Local data, larger meaning.</h2>
          <p>
            In two leadership years at Saratoga Creek, I helped coordinate 22 volunteers and remove 1,370 pounds of trash across 1.0 mile of local waterway. The numbers matter, but the bigger lesson is that ocean protection can begin with a small team in one neighborhood.
          </p>
        </div>
        <div className="year-grid">
          <div className="year-box">
            <span>2026 National River Cleanup Day</span>
            <strong>620 lbs</strong>
            <p>13 volunteers · 0.5 miles · ranked 3 / 47.</p>
          </div>
          <div className="year-box">
            <span>2025 California Coastal Cleanup Day</span>
            <strong>750 lbs</strong>
            <p>9 volunteers · 0.5 miles · ranked 8 / 56.</p>
          </div>
        </div>
      </section>
    </section>
  );
}

function GalleryPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const selected = photos[selectedPhoto];

  return (
    <section className="page page-gallery">
      <section className="section">
        <PageIntro eyebrow="Gallery" icon={Camera} title="Cleanup photo gallery.">
          These photos document the story behind the project: volunteer service, site coordination, field work, and the connection between local cleanup and ocean protection.
        </PageIntro>

        <div className="gallery-showcase">
          <div className="showcase-photo-card">
            <img src={selected.src} alt={selected.title} className="showcase-photo" />
            <div className="showcase-copy">
              <span>{selected.tag}</span>
              <h2>{selected.title}</h2>
              <p>{selected.caption}</p>
            </div>
          </div>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <PhotoCard key={photo.src} photo={photo} active={selectedPhoto === index} onClick={() => setSelectedPhoto(index)} />
          ))}
        </div>
      </section>
    </section>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("creek");

  const goToPage = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="app">
      <nav className="top-nav" aria-label="Main navigation">
        <button className="brand" onClick={() => goToPage("creek")}>
          <Waves size={22} /> From Creek to Ocean
        </button>
        <div className="nav-links">
          {pages.map((page) => (
            <button
              key={page.id}
              className={activePage === page.id ? "active" : ""}
              onClick={() => goToPage(page.id)}
            >
              {page.label}
            </button>
          ))}
        </div>
      </nav>

      {activePage === "creek" && <CreekToOceanPage goToPage={goToPage} />}
      {activePage === "impact" && <ImpactPage />}
      {activePage === "gallery" && <GalleryPage />}
    </main>
  );
}
