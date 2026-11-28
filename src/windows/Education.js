import CustomWindow from "../sub/CustomWindow";
import Highlight from "../sub/Highlight";
import { EDUCATION, CERTIFICATES } from "../const";

export default function Education({ show, handelClose, buttons: { handelNext, handelBack }, zIndex, onFocus, highlightQuery }) {

    const calcSize = () => {
        const height = window.innerHeight * 0.85;
        const width = Math.max(320, height * 1.4);

        const x = window.innerWidth / 2 - width / 2;
        const y = Math.max(20, (window.innerHeight - 50) / 2 - height / 2);

        return [width, height, x, y];
    };

    const body_style = { fontSize: '1em', display: 'flex', justifyContent: 'flex-start', padding: '1rem', flexDirection: 'column', gap: '1em', overflowY: 'auto' };

    return (
        <CustomWindow title='Education' calcSize={calcSize} body_style={body_style} show={show} handelClose={handelClose} zIndex={zIndex} onFocus={onFocus}>
            <p style={{
                border: '2px solid #222',
                padding: '0.5em 2em',
                boxShadow: '0.5em 0.5em #000',
                marginRight: '0.5em',
                fontWeight: 'bold'
            }}>Education & Degrees</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8em', width: '100%' }}>
                {EDUCATION.map((edu, idx) => (
                    <div key={idx} style={{
                        border: '2px solid #222',
                        padding: '0.8em 1em',
                        boxShadow: '0.4em 0.4em #0002',
                        background: '#fafafa',
                        marginRight: '0.5em'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                            <span style={{ fontWeight: 'bold' }}>
                                <Highlight text={edu.institution} query={highlightQuery} />
                            </span>
                            <span style={{ fontSize: '0.85em', color: '#666' }}>
                                <Highlight text={edu.date} query={highlightQuery} />
                            </span>
                        </div>
                        <div style={{ fontSize: '0.95em', marginTop: '0.3em' }}>
                            <Highlight text={`${edu.degree} - ${edu.field}`} query={highlightQuery} />
                        </div>
                    </div>
                ))}
            </div>

            <p style={{
                border: '2px solid #222',
                padding: '0.5em 2em',
                boxShadow: '0.5em 0.5em #000',
                marginRight: '0.5em',
                fontWeight: 'bold',
                marginTop: '0.5em'
            }}>Certifications & Nanodegrees</p>

            <div className="certs">
                {CERTIFICATES.map(c => (
                    <a key={c.tag + c.title} href={c.link} target="_blank" rel="noreferrer" className="cell">
                        {c.img ?
                            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                                <img src={c.img} alt="img" />
                                <span className='t'>
                                    <Highlight text={c.title} query={highlightQuery} />
                                </span>
                                <span className="tag">
                                    <Highlight text={c.tag} query={highlightQuery} />
                                </span>
                            </div>
                            :
                            <div className="cover">
                                <span className='t'>
                                    <Highlight text={c.title} query={highlightQuery} />
                                </span>
                                <span className="tag">
                                    <Highlight text={c.tag} query={highlightQuery} />
                                </span>
                            </div>
                        }
                    </a>
                ))}
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1em',
                marginTop: '1em'
            }}>
                <button onClick={handelBack} className="page-button">Back (Projects)</button>
                <button onClick={handelNext} className="page-button">Next (Info)</button>
            </div>
        </CustomWindow>
    );
}
