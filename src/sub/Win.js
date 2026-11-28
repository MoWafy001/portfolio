import { useState, useRef, useEffect } from 'react';
import { animated } from 'react-spring';

export default function Win({
    children,
    x,
    y,
    width,
    height,
    title,
    lock = false,
    resizeable = true,
    body_style,
    animation_styles,
    handelClose,
    zIndex = 10,
    onFocus,
}) {
    const page_height = window.innerHeight;
    const page_width = window.innerWidth;

    const [size, setSize] = useState({
        w: width || 320,
        h: height || 240,
    });

    const [pos, setPos] = useState({
        top: y !== undefined ? y : Math.max(10, (page_height - (height || 240)) / 2),
        left: x !== undefined ? x : Math.max(10, (page_width - (width || 320)) / 2),
    });

    const [win_title] = useState(title || 'title');

    // Drag tracking ref
    const dragRef = useRef({
        isDragging: false,
        pointerId: null,
        startX: 0,
        startY: 0,
        startLeft: 0,
        startTop: 0,
    });

    // Resize tracking ref
    const resizeRef = useRef({
        isResizing: false,
        pointerId: null,
        direction: '',
        startX: 0,
        startY: 0,
        startW: 0,
        startH: 0,
        startLeft: 0,
        startTop: 0,
    });

    // Update dimensions if initial width/height change
    useEffect(() => {
        if (width && height) {
            setSize({ w: width, h: height });
        }
    }, [width, height]);

    // Update position if initial x/y change
    useEffect(() => {
        if (x !== undefined && y !== undefined) {
            setPos({ left: x, top: y });
        }
    }, [x, y]);

    // Handle header dragging (mouse + touch)
    const handleHeaderPointerDown = (e) => {
        if (e.target.closest('.win-ops')) return;
        if (onFocus) onFocus();
        if (lock) return;

        try {
            e.currentTarget.setPointerCapture(e.pointerId);
        } catch (_) {}

        dragRef.current = {
            isDragging: true,
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            startLeft: pos.left,
            startTop: pos.top,
        };
    };

    const handleHeaderPointerMove = (e) => {
        if (!dragRef.current.isDragging || dragRef.current.pointerId !== e.pointerId) return;

        const deltaX = e.clientX - dragRef.current.startX;
        const deltaY = e.clientY - dragRef.current.startY;

        let newLeft = dragRef.current.startLeft + deltaX;
        let newTop = dragRef.current.startTop + deltaY;

        const maxLeft = Math.max(0, window.innerWidth - 60);
        const maxTop = Math.max(0, window.innerHeight - 80);

        newLeft = Math.min(Math.max(-size.w + 60, newLeft), maxLeft);
        newTop = Math.min(Math.max(0, newTop), maxTop);

        setPos({ left: newLeft, top: newTop });
    };

    const handleHeaderPointerUp = (e) => {
        if (dragRef.current.pointerId === e.pointerId) {
            try {
                e.currentTarget.releasePointerCapture(e.pointerId);
            } catch (_) {}
            dragRef.current.isDragging = false;
            dragRef.current.pointerId = null;
        }
    };

    // Handle resizing (mouse + touch)
    const handleResizePointerDown = (direction) => (e) => {
        e.stopPropagation();
        if (onFocus) onFocus();
        if (!resizeable || lock) return;

        try {
            e.currentTarget.setPointerCapture(e.pointerId);
        } catch (_) {}

        resizeRef.current = {
            isResizing: true,
            pointerId: e.pointerId,
            direction,
            startX: e.clientX,
            startY: e.clientY,
            startW: size.w,
            startH: size.h,
            startLeft: pos.left,
            startTop: pos.top,
        };
    };

    const handleResizePointerMove = (e) => {
        if (!resizeRef.current.isResizing || resizeRef.current.pointerId !== e.pointerId) return;

        const { direction, startX, startY, startW, startH, startLeft } = resizeRef.current;
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;

        const minW = Math.min(220, window.innerWidth * 0.9);
        const minH = 140;
        const maxW = window.innerWidth;
        const maxH = window.innerHeight - 50;

        let newW = startW;
        let newH = startH;
        let newLeft = pos.left;

        if (direction.includes('r')) {
            newW = Math.min(Math.max(minW, startW + deltaX), maxW - startLeft);
        }
        if (direction.includes('b')) {
            newH = Math.min(Math.max(minH, startH + deltaY), maxH - pos.top);
        }
        if (direction.includes('l')) {
            const potentialW = startW - deltaX;
            if (potentialW >= minW && (startLeft + deltaX) >= 0) {
                newW = potentialW;
                newLeft = startLeft + deltaX;
            }
        }

        setSize({ w: newW, h: newH });
        if (newLeft !== pos.left) {
            setPos((p) => ({ ...p, left: newLeft }));
        }
    };

    const handleResizePointerUp = (e) => {
        if (resizeRef.current.pointerId === e.pointerId) {
            try {
                e.currentTarget.releasePointerCapture(e.pointerId);
            } catch (_) {}
            resizeRef.current.isResizing = false;
            resizeRef.current.pointerId = null;
        }
    };

    const handleContainerPointerDown = () => {
        if (onFocus) onFocus();
    };

    return (
        <animated.div
            onPointerDown={handleContainerPointerDown}
            className="window animate-window"
            style={{
                ...animation_styles,
                top: animation_styles?.top?.to
                    ? animation_styles.top.to((v) => (animation_styles.top.isAnimating ? v : pos.top))
                    : pos.top,
                left: pos.left,
                width: size.w,
                height: animation_styles?.height?.to
                    ? animation_styles.height.to((v) => (animation_styles.height.isAnimating ? v : size.h))
                    : size.h,
                fontSize: `min(1rem, ${size.w / 20}px)`,
                overflowY: 'hidden',
                zIndex: zIndex,
            }}
        >
            <div
                draggable={false}
                onPointerDown={handleHeaderPointerDown}
                onPointerMove={handleHeaderPointerMove}
                onPointerUp={handleHeaderPointerUp}
                onPointerCancel={handleHeaderPointerUp}
                className="win-head noselect"
            >
                <div className="win-ops">
                    <div
                        onClick={(e) => {
                            e.stopPropagation();
                            if (handelClose) handelClose();
                        }}
                        className="win-close"
                        title="Close window"
                    />
                </div>
                <div className="win-title">
                    <span>{win_title}</span>
                </div>
            </div>

            <div className="win-body" style={{ overflowY: 'auto', ...body_style }}>
                {children}
            </div>

            {resizeable && !lock && (
                <>
                    <div
                        className="win-resize-handle win-resize-r"
                        onPointerDown={handleResizePointerDown('r')}
                        onPointerMove={handleResizePointerMove}
                        onPointerUp={handleResizePointerUp}
                        onPointerCancel={handleResizePointerUp}
                    />
                    <div
                        className="win-resize-handle win-resize-b"
                        onPointerDown={handleResizePointerDown('b')}
                        onPointerMove={handleResizePointerMove}
                        onPointerUp={handleResizePointerUp}
                        onPointerCancel={handleResizePointerUp}
                    />
                    <div
                        className="win-resize-handle win-resize-l"
                        onPointerDown={handleResizePointerDown('l')}
                        onPointerMove={handleResizePointerMove}
                        onPointerUp={handleResizePointerUp}
                        onPointerCancel={handleResizePointerUp}
                    />
                    <div
                        className="win-resize-handle win-resize-br"
                        onPointerDown={handleResizePointerDown('rb')}
                        onPointerMove={handleResizePointerMove}
                        onPointerUp={handleResizePointerUp}
                        onPointerCancel={handleResizePointerUp}
                    />
                    <div
                        className="win-resize-handle win-resize-bl"
                        onPointerDown={handleResizePointerDown('lb')}
                        onPointerMove={handleResizePointerMove}
                        onPointerUp={handleResizePointerUp}
                        onPointerCancel={handleResizePointerUp}
                    />
                </>
            )}
        </animated.div>
    );
}
