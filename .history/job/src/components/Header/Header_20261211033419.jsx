// // import Link from "next/link";
// // import "./header.css";
// // import { Smartphone } from "lucide-react";
// // import Image from "next/image";



// // export default function Header() {
// //     return (
// //         <header className="header">
// //             <div className="container header-content">
// //                 <Link href="/" className="logo">
// //                     <img src="/logo.png" alt="Logo" />
// //                 </Link>
// //                 <nav>
// //                     <Link href="/vacancies">Vakansiyalar</Link>
// //                     <Link href="/companies">Şirkətlər</Link>
// //                     <Link href="/courses">Kurslar</Link>
// //                     <Link href="/services">Xidmətlər</Link>
// //                     <Link href="/about">Haqqımızda</Link>
// //                 </nav>

// //                 <div className="header-actions">
// //                     <Link href="/auth" className="login-btn">
// //                         Daxil ol
// //                     </Link>
// //                     <Link href="/register" className="register-btn">
// //                         Qeydiyyat
// //                     </Link>
// //                     {/* <button>Tətbiqi yüklə</button> */}
// //                     <button>
// //                         <Smartphone size={16} />Tətbiqi yüklə
// //                     </button>
// //                 </div>

// //             </div>
// //         </header>
// //     );
// // }





// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import "./header.css";
// import { Smartphone } from "lucide-react";

// export default function Header() {
//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     useEffect(() => {
//         setIsLoggedIn(!!localStorage.getItem("accessToken"));
//     }, []);

//     const handleLogout = async () => {
//         const refreshToken = localStorage.getItem("refreshToken");
//         const deviceId = localStorage.getItem("deviceId");

//         try {
//             if (refreshToken) {
//                 const response = await fetch(
//                     `${process.env.NEXT_PUBLIC_API_URL}/api/v1/web/Auth/logout`,
//                     {
//                         method: "POST",
//                         headers: {
//                             "Content-Type": "application/json",
//                         },
//                         body: JSON.stringify({
//                             refreshToken,
//                             deviceId,
//                         }),
//                     }
//                 );

//                 if (!response.ok) {
//                     console.error("Logout API xətası");
//                 }
//             }
//         } catch (error) {
//             console.error("Logout xətası:", error);
//         } finally {
//             localStorage.removeItem("accessToken");
//             localStorage.removeItem("refreshToken");
//             localStorage.removeItem("user");

//             setIsLoggedIn(false);
//             window.location.href = "/auth";
//         }
//     };

//     return (
//         <header className="header">
//             <div className="container header-content">
//                 <Link href="/" className="logo">
//                     <img src="/logo.png" alt="Logo" />
//                 </Link>

//                 <nav>
//                     <Link href="/vacancies">Vakansiyalar</Link>
//                     <Link href="/companies">Şirkətlər</Link>
//                     <Link href="/courses">Kurslar</Link>
//                     <Link href="/services">Xidmətlər</Link>
//                     <Link href="/about">Haqqımızda</Link>
//                 </nav>

//                 <div className="header-actions">
//                     {isLoggedIn ? (
//                         <>
//                             <Link href="/profile" className="login-btn">
//                                 Profilim
//                             </Link>

//                             <button
//                                 className="register-btn"
//                                 onClick={handleLogout}
//                             >
//                                 Çıxış
//                             </button>
//                         </>
//                     ) : (
//                         <>
//                             <Link href="/auth" className="login-btn">
//                                 Daxil ol
//                             </Link>

//                             <Link href="/register" className="register-btn">
//                                 Qeydiyyat
//                             </Link>
//                         </>
//                     )}

//                     <button>
//                         <Smartphone size={16} />
//                         Tətbiqi yüklə
//                     </button>
//                 </div>
//             </div>
//         </header>
//     );
// }












