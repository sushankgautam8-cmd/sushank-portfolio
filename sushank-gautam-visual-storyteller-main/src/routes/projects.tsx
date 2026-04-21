import React, { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import mrAdCover from "@/assets/mr-ad-cover.avif";
import sushilVisaCover from "@/assets/sushil-visa-cover.jpg";
import eventsVideoCover from "@/assets/events-video-cover.jpg";
import btsCover from "@/assets/bts-cover.png";
import posing1 from "@/assets/posing-1.jpg";
import posing2 from "@/assets/posing-2.jpg";
import sacar0km1 from "@/assets/sacar-0km-1.webp";
import sacar0km2 from "@/assets/sacar-0km-2.webp";
import gorkhaliRoleplayCover from "@/assets/gorkhali-roleplay-cover.png";
import zeroKmNewYearInvite from "@/assets/0km-new-year-invitation.png";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
  validateSearch: (search: Record<string, unknown>) => ({
    tab: (search.tab as string) || "Photography",
  }),
  head: () => ({
    meta: [
      { title: "Projects — Sushank Gautam" },
      { name: "description", content: "Photography, videography, poster design, and website projects by Sushank Gautam." },
      { property: "og:title", content: "Projects — Sushank Gautam" },
      { property: "og:description", content: "Photography, videography, poster design, and web development work." },
    ],
  }),
});

const tabs = ["Photography", "Videography", "Poster Designs", "Websites"] as const;
type Tab = (typeof tabs)[number];

interface Project {
  title: string;
  role: string;
  description: string;
  type: "photo" | "video" | "poster" | "website";
  tag: string;
  videoUrl?: string;
  liveUrl?: string;
  coverImage?: string;
  images?: string[];
  viewAllUrl?: string;
}

const photographyItems: Project[] = [
  { title: "GS3 Studio — Artist Shoot", role: "Photographer & Editor", description: "Professional artist portrait session with cinematic lighting and post-processing.", type: "photo", tag: "GS3 Studio", coverImage: posing1, images: [posing1, posing2], viewAllUrl: "https://www.instagram.com/p/C-pr5A8Mr_P/?img_index=1" },
  { title: "Hetauda Consultancy — Event Coverage", role: "Photographer", description: "Full event photography coverage with color grading and retouching.", type: "photo", tag: "Hetauda Consultancy", viewAllUrl: "https://www.instagram.com/ktmconsulting_hetauda/" },
  { title: "Restaurant Branding Shoot", role: "Food Photographer", description: "Food and ambiance photography for restaurant social media presence.", type: "photo", tag: "0KM Restaurant", coverImage: sacar0km1, images: [sacar0km1, sacar0km2], viewAllUrl: "https://www.instagram.com/0km2025/p/DIF-AhZiAaq/" },
  { title: "Creative Portrait Series", role: "Creative Director", description: "Aesthetic portrait photography with neon lighting and creative concepts.", type: "photo", tag: "Personal Project", viewAllUrl: "https://www.instagram.com/" },
];

const videographyItems: Project[] = [
  { title: "Music Video — Artist Collaboration", role: "Director & Editor", description: "Full production music video with shooting, lighting, and color grading.", type: "video", tag: "Music Video", videoUrl: "#" },
  { title: "Social Media Reels — KTM Consultancy", role: "Video Editor", description: "Engaging short-form video content for Instagram and TikTok campaigns.", type: "video", tag: "Social Media", videoUrl: "https://www.tiktok.com/@ktmconsulting_hetauda/video/7610682628697492743?is_from_webapp=1&sender_device=pc", coverImage: sushilVisaCover },
  { title: "GS3 Studio — Artist MV", role: "Cinematographer", description: "Cinematic music video production at GS3 Studio, Hetauda.", type: "video", tag: "Music Video", videoUrl: "https://youtu.be/6_sqbqbrOqA", coverImage: mrAdCover },
  { title: "Event Highlight Reel", role: "Editor", description: "Dynamic event recap videos optimized for social platforms.", type: "video", tag: "Social Media", videoUrl: "https://www.tiktok.com/@ktmconsulting_hetauda/video/7590796758192590098?is_from_webapp=1&sender_device=pc", coverImage: eventsVideoCover },
  { title: "Behind The Scenes — Studio Sessions", role: "Videographer", description: "Documentary-style behind-the-scenes content from studio production work.", type: "video", tag: "BTS", videoUrl: "https://www.instagram.com/p/DRM7K-JEqz-/?hl=en", coverImage: btsCover },
];

const posterItems: Project[] = [
  { title: "0KM New Year — Live Music Night", role: "Graphic Designer", description: "Festive 2-day New Year celebration poster for 0KM Restaurant featuring live music night design with elegant typography and vintage music illustrations.", type: "poster", tag: "0KM Restaurant", coverImage: zeroKmNewYearInvite },
  { title: "Upcoming Poster Project", role: "Graphic Designer", description: "New poster design coming soon — stay tuned for the next creative drop.", type: "poster", tag: "Coming Soon" },
];

const websiteItems: Project[] = [
  { title: "Gorkhali Roleplay", role: "Front-End Developer", description: "Official website for Gorkhali Roleplay — a Nepali GTA V roleplay community featuring custom branding and immersive design.", type: "website", tag: "Gaming Community", liveUrl: "https://www.gorkhaliroleplay.com/", coverImage: gorkhaliRoleplayCover },
  { title: "Upcoming Web Project", role: "Front-End Developer", description: "New website project in development — coming soon.", type: "website", tag: "Coming Soon", liveUrl: "#" },
];

const allProjects: Record<Tab, Project[]> = {
  Photography: photographyItems,
  Videography: videographyItems,
  "Poster Designs": posterItems,
  Websites: websiteItems,
};

const tabIcons: Record<Tab, React.ReactNode> = {
  Photography: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
    </svg>
  ),
  Videography: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  ),
  "Poster Designs": (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
    </svg>
  ),
  Websites: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
};

const gradientMap: Record<Tab, string> = {
  Photography: "from-neon-purple/10 to-neon-mint/10",
  Videography: "from-neon-red/10 to-neon-purple/10",
  "Poster Designs": "from-neon-mint/10 to-neon-purple/10",
  Websites: "from-neon-mint/10 to-neon-red/10",
};

const placeholderIcons: Record<string, React.ReactNode> = {
  photo: (
    <svg className="h-12 w-12 text-neon-purple/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  video: (
    <svg className="h-14 w-14 text-neon-red/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  poster: (
    <svg className="h-12 w-12 text-neon-mint/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  website: (
    <svg className="h-12 w-12 text-neon-mint/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
};

function ProjectsPage() {
  const { tab } = Route.useSearch();
  const [activeTab, setActiveTab] = useState<Tab>((tabs.includes(tab as Tab) ? tab : "Photography") as Tab);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const openProject = (p: Project) => {
    setGalleryIndex(0);
    setSelectedProject(p);
  };

  const items = allProjects[activeTab];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <StarfieldBackground />

      {/* Header */}
      <div className="relative z-10 pt-28 pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-neon-mint">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          <div className="section-fade space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neon-mint">Portfolio</p>
            <h1 className="font-heading text-5xl font-bold md:text-6xl">
              My <span className="gradient-text">Projects</span>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              A collection of my creative work across photography, videography, poster design, and web development.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-wrap gap-3">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                activeTab === t
                  ? "bg-neon-mint/15 text-neon-mint neon-border"
                  : "border border-border bg-surface text-muted-foreground hover:border-neon-mint/30 hover:text-foreground"
              }`}
            >
              {tabIcons[t]}
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className={`grid gap-6 pb-20 ${activeTab === "Poster Designs" ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {items.map((item, i) => (
            <div
              key={`${activeTab}-${i}`}
              className="group glass-card overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02]"
              style={{ animationDelay: `${i * 80}ms` }}
              onClick={() => openProject(item)}
            >
              {/* Thumbnail */}
              <div className={`relative ${activeTab === "Poster Designs" ? "aspect-[3/4]" : activeTab === "Photography" ? "aspect-[4/3]" : "aspect-video"} bg-gradient-to-br ${gradientMap[activeTab]} flex items-center justify-center overflow-hidden`}>
                {item.coverImage ? (
                  <img src={item.coverImage} alt={item.title} className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  placeholderIcons[item.type]
                )}

                {/* Tag overlay */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center rounded-full border border-border/50 bg-background/70 backdrop-blur-sm px-3 py-1 text-xs font-medium text-muted-foreground">
                    {item.tag}
                  </span>
                </div>

                {/* Video play button */}
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-14 w-14 rounded-full border border-foreground/20 bg-background/30 backdrop-blur-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <svg className="h-6 w-6 text-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Website live link */}
                {item.liveUrl && (
                  <div className="absolute top-3 right-3">
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border border-neon-mint/30 bg-background/70 backdrop-blur-sm px-3 py-1 text-xs font-medium text-neon-mint transition-colors hover:bg-neon-mint/10"
                    >
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                      Live
                    </a>
                  </div>
                )}

                {/* Hover arrow */}
                <div className="absolute bottom-3 right-3 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <div className="h-8 w-8 rounded-full bg-background/60 backdrop-blur-sm flex items-center justify-center">
                    <svg className="h-4 w-4 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 space-y-2">
                <p className="text-xs font-medium text-neon-mint">{item.role}</p>
                <h3 className="font-heading text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-surface p-0 animate-scale-in [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 h-8 w-8 rounded-full border border-border bg-background/60 backdrop-blur-sm flex items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Media */}
            <div className={`relative overflow-hidden ${selectedProject.type === "poster" ? "aspect-[3/4]" : "aspect-video"} bg-gradient-to-br ${gradientMap[activeTab]} flex items-center justify-center rounded-t-2xl`}>
              {selectedProject.images && selectedProject.images.length > 0 ? (
                <>
                  <img
                    src={selectedProject.images[galleryIndex]}
                    alt={`${selectedProject.title} ${galleryIndex + 1}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setGalleryIndex((i) => (i - 1 + selectedProject.images!.length) % selectedProject.images!.length);
                        }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full border border-border bg-background/60 backdrop-blur-sm flex items-center justify-center text-foreground transition-colors hover:bg-background/80"
                        aria-label="Previous photo"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setGalleryIndex((i) => (i + 1) % selectedProject.images!.length);
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full border border-border bg-background/60 backdrop-blur-sm flex items-center justify-center text-foreground transition-colors hover:bg-background/80"
                        aria-label="Next photo"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {selectedProject.images.map((_, idx) => (
                          <span
                            key={idx}
                            className={`h-1.5 rounded-full transition-all ${idx === galleryIndex ? "w-6 bg-neon-mint" : "w-1.5 bg-foreground/40"}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : selectedProject.coverImage ? (
                <img src={selectedProject.coverImage} alt={selectedProject.title} className="absolute inset-0 h-full w-full object-cover" />
              ) : selectedProject.type === "video" && selectedProject.videoUrl ? (
                <div className="flex flex-col items-center gap-4">
                  {placeholderIcons.video}
                  <p className="text-sm text-muted-foreground">Video preview will appear here</p>
                </div>
              ) : (
                placeholderIcons[selectedProject.type]
              )}
            </div>

            {/* Details */}
            <div className="p-8 space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center rounded-full border border-neon-mint/30 bg-neon-mint/10 px-3 py-1 text-xs font-medium text-neon-mint">
                  {selectedProject.tag}
                </span>
                <span className="text-xs text-muted-foreground">{selectedProject.role}</span>
              </div>

              <h2 className="font-heading text-2xl font-bold">{selectedProject.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{selectedProject.description}</p>

              <div className="flex gap-3 pt-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-neon-mint/30 bg-neon-mint/10 px-5 py-2 text-sm font-medium text-neon-mint transition-colors hover:bg-neon-mint/20"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                    Visit Live Site
                  </a>
                )}
                {selectedProject.videoUrl && (
                  <a
                    href={selectedProject.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-neon-red/30 bg-neon-red/10 px-5 py-2 text-sm font-medium text-neon-red transition-colors hover:bg-neon-red/20"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch Video
                  </a>
                )}
                {selectedProject.viewAllUrl && (
                  <a
                    href={selectedProject.viewAllUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-neon-purple/30 bg-neon-purple/10 px-5 py-2 text-sm font-medium text-neon-purple transition-colors hover:bg-neon-purple/20"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    View All Photos
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
