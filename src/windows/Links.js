import CustomWindow from "../sub/CustomWindow";
import Highlight from "../sub/Highlight";
import { LINKS } from "../const";

export default function Links({ show, handelClose, buttons: { handelNext, handelBack }, zIndex, onFocus, highlightQuery }) {

    const calcSize = () => {
        const height = window.innerHeight * 0.7;
        const width = Math.max(300, height * 0.85);

        const x = window.innerWidth / 2 - width / 2;
        const y = Math.max(20, (window.innerHeight - 50) / 2 - height / 2);

        return [width, height, x, y];
    };

    const body_style = { fontSize: '1em', display: 'flex', justifyContent: 'flex-start', padding: '1rem', flexDirection: 'column', gap: '1em' };

    return (
        <CustomWindow title='Links' calcSize={calcSize} body_style={body_style} show={show} handelClose={handelClose} zIndex={zIndex} onFocus={onFocus}>
            <div className="list">
                <ul>
                    {LINKS.map(link => (
                        <a key={link.href + link.title} target="_blank" rel="noreferrer" href={link.href}>
                            <li style={{ '--brd': link.brd, '--sdw': link.sdw }} className="page-button">
                                <Highlight text={link.title} query={highlightQuery} />
                            </li>
                        </a>
                    ))}
                </ul>
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1em'
            }}>
                <button onClick={handelBack} className="page-button">Back (Info)</button>
                <button onClick={handelNext} className="page-button">Next (Skills)</button>
            </div>
        </CustomWindow>
    );
}
