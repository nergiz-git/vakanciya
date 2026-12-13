
// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// export async function apiRequest(endpoint, data) {
//     const response = await fetch(
//         `${API_BASE_URL}${endpoint}`,
//         {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify(data),
//         }
//     );

//     const text = await response.text();

//     let result;

//     try {
//         result = text ? JSON.parse(text) : null;
//     } catch {
//         result = text;
//     }

//     if (!response.ok) {
//         throw new Error(
//             result?.message || result || "Xəta baş verdi"
//         );
//     }

//     return result;
// }




const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiRequest(endpoint, data) {
    if (!API_BASE_URL) {
        throw new Error("API URL təyin edilməyib.");
    }

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        }
    );

    const text = await response.text();

    let result;

    try {
        result = text ? JSON.parse(text) : null;
    } catch {
        result = text;
    }

    if (!response.ok) {
        const message =
            typeof result === "object" && result !== null
                ? result.message || result.title
                : result;

        throw new Error(
            message || `Server xətası: ${response.status}`
        );
    }

    return result;
}



export async function refreshTokens() {
    const oldRefreshToken = localStorage.getItem("refreshToken");

    if (!oldRefreshToken) {
        throw new Error("Refresh token tapılmadı.");
    }

    const result = await apiRequest(
        "/api/v1/web/Auth/refresh",
        {
            refreshToken: oldRefreshToken
        }
    );

    const data = result?.data;

    if (!data?.accessToken || !data?.refreshToken) {
        throw new Error("Yeni tokenlər əldə edilmədi.");
    }

    // Hər iki tokeni yenilə
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    // İstifadəçi məlumatı da yenilənibsə saxla
    if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
    }

    return data;
}
