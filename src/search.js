import { INFO, LINKS, SKILLS, EXPERIENCES, PROJECTS, EDUCATION, CERTIFICATES } from './const';

export function searchPortfolio(query) {
    if (!query || !query.trim()) return [];

    const q = query.trim().toLowerCase();
    const results = [];

    // 1. Info Window
    if (INFO.about && INFO.about.toLowerCase().includes(q)) {
        results.push({
            window: 'info',
            windowTitle: 'Info',
            icon: '👤',
            itemTitle: 'About Mohamed Wafy',
            snippet: getSnippet(INFO.about, q),
            matchTerm: query.trim(),
        });
    }

    // 2. Links Window
    LINKS.forEach((link) => {
        if (link.title.toLowerCase().includes(q) || link.href.toLowerCase().includes(q)) {
            results.push({
                window: 'links',
                windowTitle: 'Links',
                icon: '🔗',
                itemTitle: link.title,
                snippet: link.href,
                matchTerm: query.trim(),
            });
        }
    });

    // 3. Skills Window
    SKILLS.forEach((skill) => {
        if (skill.toLowerCase().includes(q)) {
            results.push({
                window: 'skills',
                windowTitle: 'Skills',
                icon: '⚡',
                itemTitle: skill,
                snippet: `Technical Skill: ${skill}`,
                matchTerm: query.trim(),
            });
        }
    });

    // 4. Experience Window
    EXPERIENCES.forEach((exp) => {
        const companyMatch = exp.company.toLowerCase().includes(q);
        const roleMatch = exp.role.toLowerCase().includes(q);
        const pointMatch = exp.points.find((p) => p.toLowerCase().includes(q));

        if (companyMatch || roleMatch || pointMatch) {
            results.push({
                window: 'experience',
                windowTitle: 'Experience',
                icon: '💼',
                itemTitle: `${exp.company} - ${exp.role}`,
                snippet: pointMatch ? getSnippet(pointMatch, q) : `${exp.role} at ${exp.company} (${exp.period})`,
                matchTerm: query.trim(),
            });
        }
    });

    // 5. Projects Window
    PROJECTS.forEach((proj) => {
        const titleMatch = proj.title.toLowerCase().includes(q);
        const tagMatch = proj.tag.toLowerCase().includes(q);
        const descMatch = proj.desc && proj.desc.toLowerCase().includes(q);

        if (titleMatch || tagMatch || descMatch) {
            results.push({
                window: 'projects',
                windowTitle: 'Projects',
                icon: '🚀',
                itemTitle: proj.title,
                snippet: proj.desc || proj.tag,
                matchTerm: query.trim(),
            });
        }
    });

    // 6. Education Window
    EDUCATION.forEach((edu) => {
        const instMatch = edu.institution.toLowerCase().includes(q);
        const degMatch = edu.degree.toLowerCase().includes(q);
        const fieldMatch = edu.field.toLowerCase().includes(q);

        if (instMatch || degMatch || fieldMatch) {
            results.push({
                window: 'education',
                windowTitle: 'Education',
                icon: '🎓',
                itemTitle: `${edu.institution}`,
                snippet: `${edu.degree} - ${edu.field} (${edu.date})`,
                matchTerm: query.trim(),
            });
        }
    });

    CERTIFICATES.forEach((cert) => {
        const titleMatch = cert.title.toLowerCase().includes(q);
        const tagMatch = cert.tag.toLowerCase().includes(q);

        if (titleMatch || tagMatch) {
            results.push({
                window: 'education',
                windowTitle: 'Education (Cert)',
                icon: '📜',
                itemTitle: cert.title,
                snippet: cert.tag,
                matchTerm: query.trim(),
            });
        }
    });

    return results;
}

function getSnippet(text, q) {
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return text.slice(0, 80) + '...';
    const start = Math.max(0, idx - 30);
    const end = Math.min(text.length, idx + q.length + 50);
    const prefix = start > 0 ? '...' : '';
    const suffix = end < text.length ? '...' : '';
    return prefix + text.slice(start, end).trim() + suffix;
}
