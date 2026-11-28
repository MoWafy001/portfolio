import CustomWindow from "../sub/CustomWindow";
import Highlight from "../sub/Highlight";
import { SKILLS } from "../const";

export default function Skills({ show, handelClose, buttons: { handelNext, handelBack }, zIndex, onFocus, highlightQuery }) {

    const calcSize = () => {
        const height = window.innerHeight * 0.7;
        const width = Math.max(320, height * 1.5);

        const x = window.innerWidth / 2 - width / 2;
        const y = Math.max(20, (window.innerHeight - 50) / 2 - height / 2);

        return [width, height, x, y];
    };

    const body_style = { fontSize: '1em', display: 'flex', justifyContent: 'flex-start', padding: '1rem', flexDirection: 'column', gap: '1em' };

    return (
        <CustomWindow title='skills' calcSize={calcSize} body_style={body_style} show={show} handelClose={handelClose} zIndex={zIndex} onFocus={onFocus}>
            <p style={{
                border: '2px solid #222',
                padding: '0.5em 2em',
                boxShadow: '0.5em 0.5em #000',
                marginRight: '0.5em'
            }}>Skills</p>

            <div className="skills">
                {SKILLS.map(skill => (
                    <span key={skill} className="cell">
                        <Highlight text={skill} query={highlightQuery} />
                    </span>
                ))}
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1em'
            }}>
                <button onClick={handelBack} className="page-button">Back (Links)</button>
                <button onClick={handelNext} className="page-button">Next (Experience)</button>
            </div>
        </CustomWindow>
    );
}
