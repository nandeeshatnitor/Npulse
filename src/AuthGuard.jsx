import React, { useEffect, useState } from "react";
import { useMsal, useIsAuthenticated } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import { graphConfig, graphTokenRequest, HR_GROUP_ID } from "./authConfig";
import LoginPage from "./LoginPage";

const ACCENT = "#c0392b";

function LoadingScreen() {
    return (
        <div style={{
            minHeight: "100vh",
            background: "#0f1115",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
        }}>
            <div style={{
                width: 48, height: 48,
                border: "3px solid rgba(255,255,255,0.08)",
                borderTop: `3px solid ${ACCENT}`,
                borderRadius: "50%",
                animation: "spin 0.9s linear infinite",
            }} />
            <p style={{ color: "#4a5568", fontSize: 13 }}>Verifying access…</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    );
}

export default function AuthGuard({ children }) {
    const { instance, inProgress, accounts } = useMsal();
    const isAuthenticated = useIsAuthenticated();
    const [authState, setAuthState] = useState("loading");
    const [accessError, setAccessError] = useState("");

    useEffect(() => {
        if (inProgress !== InteractionStatus.None) return;

        if (!isAuthenticated) {
            setAuthState("unauthenticated");
            return;
        }

        if (!HR_GROUP_ID) {
            console.warn("[AuthGuard] VITE_HR_GROUP_ID not set — allowing all authenticated users (dev mode).");
            setAuthState("authorised");
            return;
        }

        checkHRGroupMembership();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthenticated, inProgress]);

    async function checkHRGroupMembership() {
        setAuthState("loading");
        try {
            const tokenResponse = await instance.acquireTokenSilent({
                ...graphTokenRequest,
                account: accounts[0],
            });

            const res = await fetch(graphConfig.groupsEndpoint, {
                headers: { Authorization: `Bearer ${tokenResponse.accessToken}` },
            });

            if (!res.ok) throw new Error(`Graph API error: ${res.status}`);

            const data = await res.json();
            const groupIds = (data.value || []).map(g => g.id);

            if (groupIds.includes(HR_GROUP_ID)) {
                setAuthState("authorised");
            } else {
                setAccessError("Your Microsoft account is not in the Npulse HR Admins group. Contact IT to request access.");
                setAuthState("denied");
            }
        } catch (err) {
            console.error("[AuthGuard] Group check failed:", err);
            setAccessError("Unable to verify HR group membership. Try signing in again or contact IT support.");
            setAuthState("denied");
        }
    }

    if (authState === "loading") return <LoadingScreen />;
    if (authState === "unauthenticated") return <LoginPage />;
    if (authState === "denied") {
        return (
            <div>
                <LoginPage error={accessError} />
                <div style={{ position: "fixed", bottom: 20, right: 24 }}>
                    <button
                        onClick={() => instance.logoutRedirect()}
                        style={{
                            background: "rgba(255,255,255,0.06)",
                            color: "#7a8499",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: 10,
                            padding: "8px 16px",
                            fontSize: 12,
                            cursor: "pointer",
                        }}
                    >
                        Sign out &amp; try a different account
                    </button>
                </div>
            </div>
        );
    }

    return children;
}