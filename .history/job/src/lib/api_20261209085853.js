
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



