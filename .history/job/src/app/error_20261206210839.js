// "use client";

// import ServerError from "@/components/Server-error/server-error";

// export default function Error({ error, reset }) {
//   return <ServerError reset={reset} />;
// }



export default function Home() {
  throw new Error("Test 500 error");
}