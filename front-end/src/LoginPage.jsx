import React from "react";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "./authConfig";
import nitorLogo from "./assets/nitor-logo.png";

const MS_BLUE = "#0078d4";

export default function LoginPage({ error }) {
    const { instance } = useMsal();

    function handleLogin() {
        instance.loginRedirect(loginRequest).catch(console.error);
    }

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #0f1115 0%, #1b1d24 60%, #0f1115 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Inter, system-ui, sans-serif",
        }}>
            <div style={{
                background: "rgba(27, 29, 36, 0.9)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 24,
                padding: "48px 44px",
                width: "100%",
                maxWidth: 420,
                boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
                textAlign: "center",
            }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginBottom: 32 }}>
                    <img src={nitorLogo} alt="Nitor Infotech" style={{ height: 28, mixBlendMode: "screen" }} />
                    <span style={{ color: "#fff", fontSize: 17, fontWeight: 700, fontFamily: "Outfit, sans-serif", letterSpacing: 1, borderLeft: "1px solid rgba(255,255,255,0.15)", paddingLeft: 14 }}>
                        NPULSE
                    </span>
                </div>

                <h1 style={{ fontSize: 24, fontWeight: 700, color: "#fff", margin: "0 0 8px", fontFamily: "Outfit, sans-serif" }}>
                    HR Admin Portal
                </h1>
                <p style={{ fontSize: 14, color: "#7a8499", margin: "0 0 32px", lineHeight: 1.6 }}>
                    Sign in with your Nitor Microsoft account to access the dashboard.
                </p>

                {error && (
                    <div style={{
                        background: "rgba(192,57,43,0.1)",
                        border: "1px solid rgba(192,57,43,0.3)",
                        borderRadius: 12,
                        padding: "12px 16px",
                        marginBottom: 24,
                        fontSize: 13,
                        color: "#e57368",
                        textAlign: "left",
                        lineHeight: 1.5,
                    }}>
                        <strong>Access Denied.</strong><br />
                        {error}
                    </div>
                )}

                <button
                    onClick={handleLogin}
                    style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 12,
                        padding: "13px 20px",
                        background: MS_BLUE,
                        color: "#fff",
                        border: "none",
                        borderRadius: 12,
                        fontSize: 15,
                        fontWeight: 600,
                        cursor: "pointer",
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="1" y="1" width="9" height="9" fill="#f25022" />
                        <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
                        <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
                        <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
                    </svg>
                    Sign in with Microsoft
                </button>

                <p style={{ fontSize: 12, color: "#4a5568", marginTop: 28, lineHeight: 1.6 }}>
                    Access is restricted to members of the<br />
                    <strong style={{ color: "#626d7f" }}>Npulse HR Admins</strong> security group.
                </p>
            </div>
        </div>
    );
}