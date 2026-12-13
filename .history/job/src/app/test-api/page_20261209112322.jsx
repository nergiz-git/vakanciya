
"use client";

import { apiRequest } from "@/lib/api";

export default function TestApiPage() {
    const testMe = async () => {
        try {
            const result = await apiRequest(
                "/api/v1/web/Me",
                undefined,
                "GET"
            );

            console.log("Me API nəticəsi:", result);
        } catch (error) {
            console.error("Me API xətası:", error.message);
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <h1>API Test</h1>

            <button onClick={testMe}>
                Me API test
            </button>
        </div>
    );
}
