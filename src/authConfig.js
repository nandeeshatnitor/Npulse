// Microsoft Entra ID (Azure AD) MSAL configuration for Npulse HR Dashboard.
//
// .env mein ye set karna (project root mein, npulse-dashboard folder ke andar):
//   VITE_AZURE_CLIENT_ID  — App Registration → Overview → Application (client) ID
//   VITE_AZURE_TENANT_ID  — App Registration → Overview → Directory (tenant) ID
//   VITE_HR_GROUP_ID      — Entra ID → Groups → "Npulse HR Admins" → Object ID
//
// Jab tak VITE_HR_GROUP_ID set nahi hai, koi bhi authenticated Microsoft
// account access kar payega (dev mode). IT jaise hi group ID de, .env mein
// daal do — restriction auto-activate ho jayega, code change nahi karna.

export const msalConfig = {
    auth: {
        clientId: import.meta.env.VITE_AZURE_CLIENT_ID || "",
        authority: `https://login.microsoftonline.com/${import.meta.env.VITE_AZURE_TENANT_ID || "common"}`,
        redirectUri: window.location.origin,
        postLogoutRedirectUri: window.location.origin,
    },
    cache: {
        cacheLocation: "sessionStorage",
        storeAuthStateInCookie: true,
    },
};

export const loginRequest = {
    scopes: ["User.Read", "GroupMember.Read.All"],
};

export const graphTokenRequest = {
    scopes: ["User.Read", "GroupMember.Read.All"],
};

export const graphConfig = {
    meEndpoint: "https://graph.microsoft.com/v1.0/me",
    groupsEndpoint: "https://graph.microsoft.com/v1.0/me/memberOf?$select=id,displayName",
};

export const HR_GROUP_ID = import.meta.env.VITE_HR_GROUP_ID || "";