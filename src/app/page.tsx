import Image from "next/image";
import { css } from "../../styled-system/css";

export default function Home() {
  return (
    <main>
      <div
        className={css({
          color: "red",
        })}
      >
        CIAO
      </div>
    </main>
  );
}
