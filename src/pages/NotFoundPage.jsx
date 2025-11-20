import {useNavigate} from "react-router-dom";

export default function () {
    const navigate = useNavigate();
    return (
        <div className="404-page-container" style={{paddingTop: '40px'}}>
            <center>
                <div className="page-header">
                    <div className="page-title" >
                        <h1>404</h1>
                        <p className="page-subtitle">Unfortunately the page you're looking for doesn't exist.</p>
                        <button
                            onClick={() => navigate('/')}
                            className="primary"
                        >Go to main page</button>
                    </div>
                </div>
            </center>
        </div>
    )
}