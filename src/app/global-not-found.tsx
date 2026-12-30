import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import "@/styles/global.css";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className={styles.page}>
          <h1 className={styles.code}>404</h1>
          <p>
            There is no page at this address.{" "}
            <Link href="/en">Go to the homepage</Link>
          </p>
          <p lang="hu">
            Ezen a címen nincs oldal.{" "}
            <Link href="/hu">Vissza a kezdőlapra</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
