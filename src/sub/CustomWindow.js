import { Transition, easings } from "react-spring";
import Win from "./Win";

// Check if mobile or small screen
const isSmallScreen = () => {
    if (typeof window === 'undefined') return false;
    if (window.innerWidth <= window.innerHeight) return true;
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) return true;
    return false;
};

export default function CustomWindow({
    title,
    show,
    body_style,
    calcSize,
    handelClose,
    lock = false,
    resizeable = true,
    children,
    zIndex = 10,
    onFocus,
}) {
    let [width, height, x, y] = calcSize ? calcSize() : [320, 240, 50, 50];

    if (isSmallScreen()) {
        width = Math.min(window.innerWidth * 0.92, width);
        height = Math.min((window.innerHeight - 55) * 0.9, height);
        x = Math.max(10, window.innerWidth / 2 - width / 2);
        y = Math.max(10, (window.innerHeight - 55) / 2 - height / 2);
    }

    return (
        <Transition
            items={show}
            from={{ opacity: 0, top: y * 2, height: height / 4 }}
            enter={{ opacity: 1, top: y, height }}
            leave={{ opacity: 0, top: y * 2, height: height / 4 }}
            config={{
                duration: 600,
                easing: easings.easeInOutBack,
            }}
        >
            {(props, s) =>
                s && (
                    <Win
                        body_style={body_style}
                        handelClose={handelClose}
                        animation_styles={props}
                        title={title}
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        lock={lock}
                        resizeable={resizeable}
                        zIndex={zIndex}
                        onFocus={onFocus}
                    >
                        {children}
                    </Win>
                )
            }
        </Transition>
    );
}
