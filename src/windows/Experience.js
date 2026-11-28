import CustomWindow from "../sub/CustomWindow";
import Highlight from "../sub/Highlight";
import { EXPERIENCES } from "../const";

export default function Experience({ show, handelClose, buttons: { handelNext, handelBack }, zIndex, onFocus, highlightQuery }) {

    const calcSize = () => {
        const height = window.innerHeight * 0.82;
        const width = Math.max(320, height * 1.3);

        const x = window.innerWidth / 2 - width / 2;
        const y = Math.max(20, (window.innerHeight - 50) / 2 - height / 2);

        return [width, height, x, y];
    };

    const body_style = {
        fontSize: '1em',
        display: 'flex',
        justifyContent: 'flex-start',
        padding: '1rem',
        flexDirection: 'column',
        gap: '1em',
        overflowY: 'auto'
    };

    return (
        <CustomWindow title='Experience' calcSize={calcSize} body_style={body_style} show={show} handelClose={handelClose} zIndex={zIndex} onFocus={onFocus}>
            <p style={{
                border: '2px solid #222',
                padding: '0.5em 2em',
                boxShadow: '0.5em 0.5em #000',
                marginRight: '0.5em',
                fontWeight: 'bold'
            }}>Experience</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2em', width: '100%' }}>
                {EXPERIENCES.map((exp, idx) => (
                    <div key={idx} style={{
                        border: '2px solid #222',
                        padding: '1em',
                        boxShadow: '0.4em 0.4em #0002',
                        background: '#fafafa',
                        marginRight: '0.5em'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '0.4em' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.1em' }}>
                                <Highlight text={exp.company} query={highlightQuery} />
                            </span>
                            <span style={{ fontSize: '0.85em', color: '#666' }}>
                                <Highlight text={`${exp.period} | ${exp.location}`} query={highlightQuery} />
                            </span>
                        </div>
                        <div style={{ fontWeight: 600, color: '#333', marginBottom: '0.5em' }}>
                            <Highlight text={exp.role} query={highlightQuery} />
                        </div>
                        <ul style={{ paddingLeft: '1.2em', margin: 0 }}>
                            {exp.points.map((pt, pIdx) => (
                                <li key={pIdx} style={{ marginBottom: '0.3em', fontSize: '0.9em', lineHeight: '1.4em' }}>
                                    <Highlight text={pt} query={highlightQuery} />
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1em',
                marginTop: '1em'
            }}>
                <button onClick={handelBack} className="page-button">Back (Skills)</button>
                <button onClick={handelNext} className="page-button">Next (Projects)</button>
            </div>
        </CustomWindow>
    );
}
