import CustomWindow from "../sub/CustomWindow";

export default function Navigate({ show, handelClose, buttons: {
    info, links, skills, experience, projects, education
}, zIndex, onFocus }) {

    const calcSize = () => {
        const height = window.innerHeight * 0.9;
        const width = Math.max(260, window.innerWidth / 4);

        const x = 20;
        const y = window.innerHeight / 2 - height / 2;

        return [width, height, x, y];
    };

    const body_style = { fontSize: '1em', display: 'flex', justifyContent: 'flex-start', padding: '1rem', flexDirection: 'column', gap: '1em' };

    return (
        <CustomWindow title='Navigate' calcSize={calcSize} body_style={body_style} show={show} handelClose={handelClose} zIndex={zIndex} onFocus={onFocus}>
            <p style={{
                border: '2px solid #222',
                padding: '1em',
                boxShadow: '0.6em 0.6em #000',
                marginRight: '0.6em'
            }}>Click a link to open a window</p>

            <div className="list">
                <ul>
                    <li onClick={info} className="page-button">Info</li>
                    <li onClick={links} className="page-button">Links/Contacts</li>
                    <li onClick={skills} className="page-button">Skills</li>
                    <li onClick={experience} className="page-button">Experience</li>
                    <li onClick={projects} className="page-button">Projects</li>
                    <li onClick={education} className="page-button">Education</li>
                </ul>
            </div>
        </CustomWindow>
    );
}
