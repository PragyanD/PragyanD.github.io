import { useState, useRef, useEffect, useCallback } from "react";
import { PROFILE } from "../../lib/site";


function ProjectCard({ project, t }) {
    const [expanded, setExpanded] = useState(false);
    const contentRef = useRef(null);
    const [contentHeight, setContentHeight] = useState(0);

    const measureHeight = useCallback(() => {
        if (contentRef.current) {
            setContentHeight(contentRef.current.scrollHeight);
        }
    }, []);

    useEffect(() => {
        measureHeight();
    }, [expanded, measureHeight]);

    return (
        <div
            className="flex flex-col p-6 rounded-xl transition-all"
            style={{
                background: t.cardBg,
                border: `1px solid ${t.cardBorder}`,
                boxShadow: t.cardShadow,
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 6px 24px ${project.color}22`;
                e.currentTarget.style.borderColor = `${project.color}44`;
                e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = t.cardShadow;
                e.currentTarget.style.borderColor = t.cardBorder;
                e.currentTarget.style.transform = "translateY(0)";
            }}
        >
            {/* Header */}
            <div className="flex items-start gap-3 mb-3">
                <div
                    className="flex items-center justify-center flex-shrink-0 rounded-lg text-xl overflow-hidden p-1"
                    style={{
                        width: 44,
                        height: 44,
                        background: t.logoBg,
                        border: `1px solid ${project.color}33`,
                    }}
                >
                    {project.logo ? (
                        <img
                            src={project.logo}
                            alt={project.name}
                            className="w-full h-full object-contain"
                            onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.insertAdjacentHTML('afterend', '<span style="font-size:20px">\uD83D\uDCE6</span>'); }}
                        />
                    ) : (
                        project.icon
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold leading-tight" style={{ color: t.title }}>{project.name}</h3>
                    <span
                        className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block"
                        style={{ background: `${project.color}18`, color: project.color, border: `1px solid ${project.color}33` }}
                    >
                        {project.highlight}
                    </span>
                </div>
            </div>

            {/* Description */}
            <p className="text-xs leading-relaxed flex-1 mb-3" style={{ color: t.desc }}>
                {project.description}
            </p>

            {/* Stack */}
            <div className="flex flex-wrap gap-1.5 mb-3">
                {project.stack.map((s) => (
                    <span key={s} className="text-xs px-1.5 py-0.5 rounded font-mono"
                        style={{ background: t.pillBg, color: t.pillText, border: `1px solid ${t.pillBorder}` }}>
                        {s}
                    </span>
                ))}
            </div>

            {/* Expandable Case Study */}
            {project.details && (
                <>
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg transition-all self-start mb-1"
                        style={{
                            background: expanded ? `${project.color}22` : `${project.color}10`,
                            color: project.color,
                            border: `1px solid ${project.color}${expanded ? '44' : '22'}`,
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = `${project.color}30`;
                            e.currentTarget.style.borderColor = `${project.color}55`;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = expanded ? `${project.color}22` : `${project.color}10`;
                            e.currentTarget.style.borderColor = `${project.color}${expanded ? '44' : '22'}`;
                        }}
                    >
                        {expanded ? "Show Less" : "Learn More"} {expanded ? "\u25B4" : "\u25BE"}
                    </button>
                    <div
                        style={{
                            maxHeight: expanded ? contentHeight : 0,
                            opacity: expanded ? 1 : 0,
                            overflow: "hidden",
                            transition: "max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease",
                        }}
                    >
                        <div ref={contentRef} className="pt-3">
                            <div
                                className="rounded-lg p-4 space-y-3"
                                style={{
                                    background: t.detailBg,
                                    border: `1px solid ${project.color}20`,
                                }}
                            >
                                {[
                                    { label: "Challenge", text: project.details.challenge },
                                    { label: "Approach", text: project.details.approach },
                                    { label: "Impact", text: project.details.impact },
                                ].map((section) => (
                                    <div key={section.label}>
                                        <p className="text-xs font-semibold mb-1" style={{ color: project.color }}>
                                            {section.label}
                                        </p>
                                        <p className="text-xs leading-relaxed" style={{ color: t.desc }}>
                                            {section.text}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Links */}
            {project.links?.length > 0 && (
                <div className="flex gap-2">
                    {project.links.map((link) => (
                        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                            className="text-xs px-3 py-1.5 rounded-md font-medium transition-all"
                            style={{ background: `${project.color}18`, color: project.color, border: `1px solid ${project.color}33` }}>
                            {"\u2197"} {link.label}
                        </a>
                    ))}
                </div>
            )}

            {/* GitHub / Demo links */}
            {(project.github || project.demo) && (
                <div className="flex gap-2 mt-3">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                           className="text-xs px-2 py-1 rounded-lg transition-colors"
                           style={{ border: `1px solid ${t.linkBorder}`, color: t.linkText }}
                           onMouseEnter={e => e.currentTarget.style.borderColor = t.linkBorderHover}
                           onMouseLeave={e => e.currentTarget.style.borderColor = t.linkBorder}>
                            GitHub {"\u2192"}
                        </a>
                    )}
                    {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer"
                           className="text-xs px-2 py-1 rounded-lg text-white bg-blue-600/80 hover:bg-blue-600 transition-colors">
                            Live Demo {"\u2192"}
                        </a>
                    )}
                </div>
            )}
        </div>
    );
}

export default function ProjectsApp({ darkTheme = false }) {
    const t = darkTheme ? {
        containerBg: "#0a0a1e",
        cardBg: "rgba(20,20,40,0.6)",
        cardBorder: "rgba(255,255,255,0.08)",
        cardShadow: "0 2px 8px rgba(0,0,0,0.3)",
        logoBg: "rgba(255,255,255,0.08)",
        title: "rgba(255,255,255,0.9)",
        desc: "rgba(255,255,255,0.6)",
        pillBg: "rgba(255,255,255,0.08)",
        pillText: "rgba(255,255,255,0.6)",
        pillBorder: "rgba(255,255,255,0.12)",
        detailBg: "rgba(255,255,255,0.04)",
        linkBorder: "rgba(255,255,255,0.15)",
        linkBorderHover: "rgba(255,255,255,0.35)",
        linkText: "rgba(255,255,255,0.7)",
        sectionTitle: "rgba(255,255,255,0.5)",
        repoBg: "rgba(255,255,255,0.03)",
        repoBorder: "rgba(255,255,255,0.08)",
        repoBorderHover: "rgba(255,255,255,0.18)",
        repoName: "rgba(255,255,255,0.9)",
        repoDesc: "rgba(255,255,255,0.5)",
        repoLang: "rgba(255,255,255,0.35)",
        viewAllLink: "#60a5fa",
        viewAllLinkHover: "#93bbfd",
    } : {
        containerBg: "#f7f8fb",
        cardBg: "#fff",
        cardBorder: "#e8e8e8",
        cardShadow: "0 2px 8px rgba(0,0,0,0.06)",
        logoBg: "white",
        title: "#111",
        desc: "#555",
        pillBg: "#f0f0f0",
        pillText: "#555",
        pillBorder: "#e0e0e0",
        detailBg: "#f5f5f7",
        linkBorder: "#d0d0d0",
        linkBorderHover: "#aaa",
        linkText: "#555",
        sectionTitle: "#888",
        repoBg: "#fafafa",
        repoBorder: "#e8e8e8",
        repoBorderHover: "#ccc",
        repoName: "#111",
        repoDesc: "#666",
        repoLang: "#999",
        viewAllLink: "#2563eb",
        viewAllLinkHover: "#1d4ed8",
    };

    return (
        <div className="w-full h-full overflow-y-auto os-scroll p-8" style={{ background: t.containerBg }}>
            <div className="grid grid-cols-2 gap-6">
                {PROFILE.projects.map((project) => (
                    <ProjectCard key={project.name} project={project} t={t} />
                ))}
            </div>

            {/* GitHub Repositories */}
            <div className="mt-6 px-0 pb-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: t.sectionTitle }}>On GitHub</h3>
                <div className="grid grid-cols-2 gap-2">
                    {[
                        { name: 'PragyanD.github.io', desc: 'This portfolio — desktop OS built with Next.js & React', lang: 'JavaScript' },
                        { name: 'scene-recognition', desc: 'CNN-based scene recognition achieving 93% accuracy', lang: 'Python' },
                    ].map(repo => (
                        <a
                            key={repo.name}
                            href={`${PROFILE.links.github}/${repo.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-xl transition-colors"
                            style={{ border: `1px solid ${t.repoBorder}`, background: t.repoBg }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = t.repoBorderHover}
                            onMouseLeave={e => e.currentTarget.style.borderColor = t.repoBorder}
                        >
                            <p className="text-xs font-semibold truncate" style={{ color: t.repoName }}>{repo.name}</p>
                            <p className="text-xs mt-1 leading-tight line-clamp-2" style={{ color: t.repoDesc }}>{repo.desc}</p>
                            <p className="text-xs mt-2" style={{ color: t.repoLang }}>{"\u25CF"} {repo.lang}</p>
                        </a>
                    ))}
                </div>
                <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-3 text-center text-xs text-blue-400 hover:text-blue-300 transition-colors"
                >
                    View all repositories {"\u2192"}
                </a>
            </div>
        </div>
    );
}
