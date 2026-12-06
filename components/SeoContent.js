import { PROFILE } from "../lib/site";

/**
 * The profile as plain, server-rendered HTML, so the page says who it is about
 * before any JavaScript runs. Search engines and screen readers read this; the
 * desktop OS is what sighted visitors see, so `.seo-content` (globals.css)
 * clips it out of view. Without JavaScript a <noscript> style in _document.js
 * un-clips it and it becomes the page.
 *
 * Links are out of the tab order because nobody can see where focus would land.
 * Keep this to plain elements: no client state, nothing that waits on hydration.
 */
export default function SeoContent() {
    const { name, role, bio, links, experience, projects, education, certifications, skills } = PROFILE;

    return (
        <main className="seo-content">
            <h1>{name}</h1>
            <p>{role}</p>

            <section>
                <h2>About</h2>
                <p>{bio}</p>
            </section>

            <section>
                <h2>Experience</h2>
                {experience.map((job) => (
                    <article key={job.company}>
                        <h3>{job.title}, {job.company}</h3>
                        <p>{job.location} · {job.duration}</p>
                        <ul>
                            {job.highlights.map((line) => <li key={line}>{line}</li>)}
                        </ul>
                    </article>
                ))}
            </section>

            <section>
                <h2>Projects</h2>
                {projects.map((project) => (
                    <article key={project.name}>
                        <h3>{project.name}</h3>
                        <p>{project.description}</p>
                        <p>Built with {project.stack.join(", ")}.</p>
                        {project.github && (
                            <p><a href={project.github} tabIndex={-1}>{project.name} on GitHub</a></p>
                        )}
                    </article>
                ))}
            </section>

            <section>
                <h2>Education</h2>
                <p>{education.degree}, {education.school} ({education.schoolFullName}), {education.location} · {education.duration}</p>
                {certifications.map((cert) => (
                    <p key={cert.name}>{cert.name} · {cert.issuer} · {cert.year}</p>
                ))}
            </section>

            <section>
                <h2>Skills</h2>
                {skills.map((group) => (
                    <p key={group.category}>{group.category}: {group.items.join(", ")}</p>
                ))}
            </section>

            <section>
                <h2>Links</h2>
                <ul>
                    <li><a href={links.github} tabIndex={-1}>{name} on GitHub</a></li>
                    <li><a href={links.linkedin} tabIndex={-1}>{name} on LinkedIn</a></li>
                    <li><a href={links.resume} tabIndex={-1}>Resume (PDF)</a></li>
                    <li><a href={`mailto:${links.email}`} tabIndex={-1}>Email</a></li>
                </ul>
            </section>
        </main>
    );
}
