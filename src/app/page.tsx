import Image from "next/image";
import styles from "./page.module.css";
import Cards from "@/components/cars";
import Graficos from "@/components/graficos";
import Registros from "@/components/registro"

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.conteinerCards}>
        <Cards/>
      </div>

      <div className={styles.conteinerGraficos}>
        <Graficos/>
      </div>
      
      <div className={styles.conteinerRegistros}>
        <Registros/>
      </div>
    </div>
  );
}
