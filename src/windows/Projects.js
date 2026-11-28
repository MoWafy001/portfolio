import CustomWindow from "../sub/CustomWindow";
import Highlight from "../sub/Highlight";
import { PROJECTS } from "../const";

export default function Projects({ show, handelClose, buttons: { handelNext, handelBack }, zIndex, onFocus, highlightQuery }) {

    const calcSize = () => {
        const height = window.innerHeight * 0.85;
        const width = Math.max(320, height * 1.4);

        const x = window.innerWidth / 2 - width / 2;
        const y = Math.max(20, (window.innerHeight - 50) / 2 - height / 2);

        return [width, height, x, y];
    };

    const body_style = { fontSize: '1em', display: 'flex', justifyContent: 'flex-start', padding: '1rem', flexDirection: 'column', gap: '1em' };

    return (
        <CustomWindow title='projects' calcSize={calcSize} body_style={body_style} show={show} handelClose={handelClose} zIndex={zIndex} onFocus={onFocus}>
            <p style={{
                border: '2px solid #222',
                padding: '0.5em 2em',
                boxShadow: '0.5em 0.5em #000',
                marginRight: '0.5em'
            }}>Projects</p>

            <div className="projects">
                {PROJECTS.map(p => (
                    <a key={p.tag + p.title} href={p.link} target="_blank" rel="noreferrer" className="cell" title={p.desc || p.title}>
                        {p.img ?
                            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                                <img src={p.img} alt="img" />
                                <span className='t'>
                                    <Highlight text={p.title} query={highlightQuery} />
                                </span>
                                <span className="tag">
                                    <Highlight text={p.tag} query={highlightQuery} />
                                </span>
                            </div>
                            :
                            <div className="cover">
                                <span className='t'>
                                    <Highlight text={p.title} query={highlightQuery} />
                                </span>
                                <span className="tag">
                                    <Highlight text={p.tag} query={highlightQuery} />
                                </span>
                            </div>
                        }
                    </a>
                ))}
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1em'
            }}>
                <button onClick={handelBack} className="page-button">Back (Experience)</button>
                <button onClick={handelNext} className="page-button">Next (Education)</button>
            </div>
        </CustomWindow>
    );
}
