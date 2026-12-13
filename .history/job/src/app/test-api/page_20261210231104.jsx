
"use client";

import { apiRequest } from "@/lib/api";

export default function TestApiPage() {
    const testMe = async () => {
        try {
            const result = await apiRequest(
                "/api/v1/web/cv/educations",
                undefined,
                "GET"
            );

            console.log("EDUCATIONS RESPONSE:", result);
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
