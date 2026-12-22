import InscriptionSite from "../component/elements/InscriptionSite";

function Inscription({ onSignup }) {
    return (
        <InscriptionSite onSignup={onSignup} />
    );
}

export default Inscription;