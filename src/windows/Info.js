import CustomWindow from "../sub/CustomWindow";
import Highlight from "../sub/Highlight";
import { INFO } from '../const';

export default function Info({ show, handelClose, buttons: { handelNext }, zIndex, onFocus, highlightQuery }) {

    const calcSize = () => {
        const height = window.innerHeight * 0.72;
        const width = Math.max(300, height * 0.75);

        const x = window.innerWidth / 2 - width / 2;
        const y = Math.max(20, (window.innerHeight - 50) / 2 - height / 2);

        return [width, height, x, y];
    };

    const body_style = { fontSize: '1em', display: 'flex', justifyContent: 'flex-start', padding: '1rem', flexDirection: 'column', gap: '1em' };

    return (
        <CustomWindow title='Info' calcSize={calcSize} body_style={body_style} show={show} handelClose={handelClose} zIndex={zIndex} onFocus={onFocus}>
            <img className="noselect profpic" draggable={false} src={INFO.pic} alt="profile pic" />

            <p style={{
                border: '2px solid #222',
                padding: '1em',
                boxShadow: '0.6em 0.6em #000',
                marginRight: '0.6em',
                lineHeight: '1.4em'
            }}>
                <Highlight text={INFO.about} query={highlightQuery} />
            </p>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1em'
            }}>
                <button onClick={handelNext} className="page-button">Next (Links)</button>
            </div>
        </CustomWindow>
    );
}
