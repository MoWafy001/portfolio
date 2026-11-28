import React, { useState, useEffect, useRef } from 'react';
import { searchPortfolio } from '../search';

const TASKBAR_ITEMS = [
    { id: 'info', title: 'Info', icon: '👤' },
    { id: 'links', title: 'Links', icon: '🔗' },
    { id: 'skills', title: 'Skills', icon: '⚡' },
    { id: 'experience', title: 'Experience', icon: '💼' },
    { id: 'projects', title: 'Projects', icon: '🚀' },
    { id: 'education', title: 'Education', icon: '🎓' },
];

export default function Taskbar({
    windows,
    activeWindow,
    onToggleWindow,
    onSelectSearchResult,
}) {
    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isOpenSearch, setIsOpenSearch] = useState(false);
    const [timeStr, setTimeStr] = useState('');

    const searchRef = useRef(null);
    const resumeUrl = 'https://drive.google.com/file/d/1IqvGhuTYpZm7vPnNZRrB2llBPSJZhS0w/view?usp=sharing';

    // Live clock
    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            setTimeStr(
                now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            );
        };
        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    // Perform live search
    useEffect(() => {
        if (!searchQuery.trim()) {
            setResults([]);
            setIsOpenSearch(false);
            return;
        }
        const matches = searchPortfolio(searchQuery);
        setResults(matches);
        setIsOpenSearch(true);
    }, [searchQuery]);

    // Close search on click outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setIsOpenSearch(false);
            }
        };
        document.addEventListener('pointerdown', handleClickOutside);
        return () => document.removeEventListener('pointerdown', handleClickOutside);
    }, []);

    const handleResultClick = (result) => {
        setIsOpenSearch(false);
        onSelectSearchResult(result.window, searchQuery);
    };

    return (
        <nav aria-label="Taskbar" className="taskbar">
            {/* Search container */}
            <div className="taskbar-search-container" ref={searchRef}>
                <div className="taskbar-search-box">
                    <span className="taskbar-search-icon" aria-hidden="true">🔍</span>
                    <input
                        type="text"
                        placeholder="Search portfolio..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => {
                            if (searchQuery.trim() && results.length > 0) {
                                setIsOpenSearch(true);
                            }
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') {
                                setIsOpenSearch(false);
                            }
                        }}
                        className="taskbar-search-input"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            className="taskbar-search-clear"
                            onClick={() => {
                                setSearchQuery('');
                                setIsOpenSearch(false);
                            }}
                            title="Clear search"
                        >
                            ✕
                        </button>
                    )}
                </div>

                {/* Search Results Dropup Menu Styled Exactly Like Windows */}
                {isOpenSearch && (
                    <div className="taskbar-search-results window">
                        <div className="win-head">
                            <div className="win-ops">
                                <div
                                    onClick={() => setIsOpenSearch(false)}
                                    className="win-close"
                                    title="Close"
                                />
                            </div>
                            <div className="win-title">
                                <span>Search ({results.length})</span>
                            </div>
                        </div>

                        {results.length === 0 ? (
                            <div className="taskbar-search-empty">
                                No matching content found for "{searchQuery}"
                            </div>
                        ) : (
                            <div className="taskbar-search-list">
                                {results.map((r, idx) => (
                                    <div
                                        key={idx}
                                        className="taskbar-search-item"
                                        onClick={() => handleResultClick(r)}
                                    >
                                        <div className="taskbar-item-top">
                                            <span className="taskbar-item-badge">
                                                {r.icon} {r.windowTitle}
                                            </span>
                                            <strong className="taskbar-item-title">{r.itemTitle}</strong>
                                        </div>
                                        <div className="taskbar-item-snippet">{r.snippet}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Taskbar Window Icons / Buttons */}
            <div className="taskbar-windows">
                {TASKBAR_ITEMS.map((item) => {
                    const isOpen = !!windows[item.id];
                    const isActive = isOpen && activeWindow === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            className={`page-button taskbar-btn ${isOpen ? 'is-open' : ''} ${isActive ? 'is-active' : ''}`}
                            onClick={() => onToggleWindow(item.id)}
                            title={`${item.title} ${isOpen ? (isActive ? '(Active)' : '(Open)') : ''}`}
                        >
                            <span className="taskbar-btn-icon">{item.icon}</span>
                            <span className="taskbar-btn-label">{item.title}</span>
                            {isOpen && <span className="taskbar-btn-dot" />}
                        </button>
                    );
                })}

                {/* Direct Resume Icon Button */}
                <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="page-button taskbar-btn taskbar-btn-resume"
                    title="Open Resume (PDF)"
                >
                    <span className="taskbar-btn-icon">📄</span>
                    <span className="taskbar-btn-label">Resume</span>
                </a>
            </div>

            {/* Retro Clock & Tray */}
            <div className="taskbar-tray">
                <span className="taskbar-clock">{timeStr}</span>
            </div>
        </nav>
    );
}
