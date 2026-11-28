import React, { useEffect, useRef } from 'react';

export default function Highlight({ text, query }) {
    const markRef = useRef(null);

    useEffect(() => {
        if (markRef.current && query && query.trim()) {
            markRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, [query]);

    if (!text || typeof text !== 'string') return text || null;
    if (!query || !query.trim()) return text;

    const trimmed = query.trim();
    const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);

    let firstMarkAssigned = false;

    return (
        <>
            {parts.map((part, i) => {
                if (part.toLowerCase() === trimmed.toLowerCase()) {
                    const assignRef = !firstMarkAssigned;
                    if (assignRef) firstMarkAssigned = true;
                    return (
                        <mark
                            key={i}
                            ref={assignRef ? markRef : null}
                            className="search-highlight"
                        >
                            {part}
                        </mark>
                    );
                }
                return part;
            })}
        </>
    );
}
