import { useNavigate } from "react-router-dom";

function LoginPage() {
    const navigate = useNavigate();

    const handlePlay = () => {
        navigate('/game');
    };

    return (
        <div className="login-page">
            <h1>Welcome to Wordle!</h1>
            <button onClick={handlePlay}>Play</button>
        </div>
    )
}

export default LoginPage;