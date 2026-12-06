import fs from 'fs';
import path from 'path';
import { render, screen } from '@testing-library/react';
import { SITE_URL, SITE_TITLE, PROFILE, buildJsonLd } from '../lib/site';
import SeoContent from '../components/SeoContent';

const readPublic = (file) => fs.readFileSync(path.join(__dirname, '..', 'public', file), 'utf8');

describe('site constants', () => {
    test('title leads with the name', () => {
        expect(SITE_TITLE).toBe('Pragyan Das | PDOS');
    });

    test('SITE_URL has no trailing slash', () => {
        expect(SITE_URL).toBe('https://pragyand.github.io');
    });

    // robots.txt and sitemap.xml are static, so a domain switch has to touch them too.
    test('robots.txt points at the sitemap on SITE_URL', () => {
        expect(readPublic('robots.txt')).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    });

    test('sitemap.xml lists the canonical homepage on SITE_URL', () => {
        expect(readPublic('sitemap.xml')).toContain(`<loc>${SITE_URL}/</loc>`);
    });
});

describe('buildJsonLd', () => {
    const graph = buildJsonLd()['@graph'];
    const ofType = (type) => graph.filter((node) => node['@type'] === type);

    test('describes exactly one person, named Pragyan Das', () => {
        const people = ofType('Person');
        expect(people).toHaveLength(1);
        expect(people[0].name).toBe('Pragyan Das');
        expect(people[0].url).toBe(`${SITE_URL}/`);
        expect(people[0].sameAs).toEqual(
            expect.arrayContaining(['https://github.com/PragyanD', 'https://www.linkedin.com/in/daspragyan'])
        );
    });

    test('the profile page is about that person', () => {
        const [page] = ofType('ProfilePage');
        const [person] = ofType('Person');
        expect(page.mainEntity['@id']).toBe(person['@id']);
    });

    test('every @id reference resolves to a node in the graph', () => {
        const ids = new Set(graph.map((node) => node['@id']));
        const refs = [];
        const walk = (value, isNode) => {
            if (Array.isArray(value)) return value.forEach((v) => walk(v, false));
            if (!value || typeof value !== 'object') return;
            const keys = Object.keys(value);
            if (!isNode && keys.length === 1 && keys[0] === '@id') refs.push(value['@id']);
            keys.forEach((k) => walk(value[k], false));
        };
        graph.forEach((node) => walk(node, true));
        expect(refs.length).toBeGreaterThan(0);
        refs.forEach((ref) => expect(ids).toContain(ref));
    });

    test('leaves the email address out', () => {
        expect(JSON.stringify(buildJsonLd())).not.toContain('@gmail.com');
    });
});

describe('SeoContent', () => {
    test('has a single h1 with the name', () => {
        render(<SeoContent />);
        const headings = screen.getAllByRole('heading', { level: 1 });
        expect(headings).toHaveLength(1);
        expect(headings[0].textContent).toBe('Pragyan Das');
    });

    test('has a section for each part of the profile', () => {
        render(<SeoContent />);
        const sections = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
        expect(sections).toEqual(['About', 'Experience', 'Projects', 'Education', 'Skills', 'Links']);
    });

    test('names every employer and project', () => {
        const { container } = render(<SeoContent />);
        expect(PROFILE.experience.length).toBeGreaterThan(0);
        expect(PROFILE.projects.length).toBeGreaterThan(0);
        [...PROFILE.experience.map((e) => e.company), ...PROFILE.projects.map((p) => p.name)].forEach((name) => {
            expect(container.textContent).toContain(name);
        });
    });

    test('links to GitHub, LinkedIn and the resume', () => {
        const { container } = render(<SeoContent />);
        const hrefs = Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'));
        expect(hrefs).toEqual(
            expect.arrayContaining([
                'https://github.com/PragyanD',
                'https://www.linkedin.com/in/daspragyan',
                '/Pragyans_Resume.pdf',
            ])
        );
    });

    // The profile is visually hidden, so Tab must never stop on one of its links.
    test('keeps its links out of the tab order', () => {
        const { container } = render(<SeoContent />);
        const links = Array.from(container.querySelectorAll('a'));
        expect(links.length).toBeGreaterThan(0);
        links.forEach((a) => expect(a.getAttribute('tabindex')).toBe('-1'));
    });
});
