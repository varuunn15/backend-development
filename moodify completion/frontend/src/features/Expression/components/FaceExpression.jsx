import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";
import "./FaceExpression.css";

export default function FaceExpression({ onClick = () => { } }) {
    const videoRef = useRef(null);
    const landmarkerRef = useRef(null);
    const streamRef = useRef(null);

    const [ expression, setExpression ] = useState("Detecting...");
    const [ isScanning, setIsScanning ] = useState(false);

    // Initialize camera and face landmarker
    useEffect(() => {
        const setupCamera = async () => {
            await init({ landmarkerRef, videoRef, streamRef });
        };
        setupCamera();

        return () => {
            if (landmarkerRef.current) {
                landmarkerRef.current.close();
            }

            if (videoRef.current?.srcObject) {
                videoRef.current.srcObject
                    .getTracks()
                    .forEach((track) => track.stop());
            }
        };
    }, []);

    async function handleClick() {
        setIsScanning(true);
        if (videoRef.current && videoRef.current.paused) {
            try {
                await videoRef.current.play();
            } catch (err) {
                console.error("Failed to play video:", err);
            }
        }
        // Simulate a brief scan pulse
        setTimeout(async () => {
            const detectedExpression = detect({ landmarkerRef, videoRef, setExpression });
            console.log(detectedExpression);
            setIsScanning(false);
            if (detectedExpression) {
                onClick(detectedExpression);
            } else {
                setExpression("No face detected");
                alert("No face detected. Please position your face clearly in front of the camera and try again!");
            }
        }, 800);
    }

    const expressionClass = expression.toLowerCase() === "detecting..." ? "detecting" : expression.toLowerCase();

    return (
        <div className="scanner-container">
            <div className="scanner-header">
                <h1>Moodify</h1>
                <p>Unlock the perfect soundtrack matched to your biometric mood. Click the button below to scan your expression.</p>
            </div>

            <div className={`webcam-card ${isScanning ? 'scanning' : ''}`}>
                <div className="camera-corner corner-tl"></div>
                <div className="camera-corner corner-tr"></div>
                <div className="camera-corner corner-bl"></div>
                <div className="camera-corner corner-br"></div>
                <div className="camera-crosshair"></div>
                
                {isScanning && <div className="scan-line"></div>}

                <video
                    ref={videoRef}
                    className="webcam-video"
                    playsInline
                />
            </div>

            <div className={`status-badge ${expressionClass}`}>
                <span className="scan-pulse"></span>
                <span>Mood: {expression}</span>
            </div>

            <button className="detect-btn" onClick={handleClick} disabled={isScanning}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                    <circle cx="12" cy="13" r="4"/>
                </svg>
                {isScanning ? "Scanning Face..." : "Scan Expression"}
            </button>
        </div>
    );
}