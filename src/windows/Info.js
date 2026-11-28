import CustomWindow from "../sub/CustomWindow";
import Highlight from "../sub/Highlight";
import { INFO } from '../const';

export default function Info({ show, handelClose, buttons: { handelNext }, zIndex, onFocus, highlightQuery }) {

    const calcSize = () => {
        const width = Math.min(680, window.innerWidth * 0.88);
        const height = Math.min(420, (window.innerHeight - 50) * 0.75);

        const x = window.innerWidth / 2 - width / 2;
        const y = Math.max(20, (window.innerHeight - 50) / 2 - height / 2);

        return [width, height, x, y];
    };

    const body_style = {
        padding: '1.2rem',
        overflowY: 'auto',
        display: 'block',
        width: '100%',
        boxSizing: 'border-box'
    };

    return (
        <CustomWindow
            title='Info'
            calcSize={calcSize}
            body_style={body_style}
            show={show}
            handelClose={handelClose}
            zIndex={zIndex}
            onFocus={onFocus}
        >
            <div className="info-container">
                <div className="info-profile">
                    <img
                        className="noselect profpic"
                        draggable={false}
                        src={INFO.pic}
                        alt="Mohamed Wafy"
                    />
                    <div className="info-meta">
                        <h2 className="info-name">Mohamed Wafy</h2>
                        <span className="info-role">Backend Engineer</span>
                        <span className="info-loc">Egypt</span>
                    </div>
                </div>

                <div className="info-details">
                    <div className="info-bio-box">
                        <p className="info-bio">
                            <Highlight text={INFO.about} query={highlightQuery} />
                        </p>
                    </div>
                </div>
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '1em',
                marginTop: '1.2em'
            }}>
                <button onClick={handelNext} className="page-button">Next (Links)</button>
            </div>
        </CustomWindow>
    );
}
