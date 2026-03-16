"use client"
import "../components/cards.css"
import { useTransacciones } from "./context";

export default function Cards (){
    const { transacciones } = useTransacciones()

    const ingresos = transacciones.filter((t)=>t.categoria ==="ingresos");
    const gastos = transacciones.filter((t)=>t.categoria ==="gastos");
    const ahorros = transacciones.filter((t)=>t.categoria === "ahorros")

    const totalIngresos = ingresos.reduce((acc,t)=>acc + parseFloat(t.monto),0);
    const totalGasto = gastos.reduce((acc,t)=>acc + parseFloat(t.monto),0);
    const totalAhorros=ahorros.reduce((acc,t)=>acc + parseFloat(t.monto),0);
    const balance = totalIngresos -totalGasto +totalAhorros;
    
    const color = ()=>{
        if(balance < 0 ){
            return "red"
        }else{
            return "green"
        }
    }

    return(
        <>
        <div className="cards"> 
            <h3>balance</h3>
            <p className={color()}>{"$" +Number(balance)}</p>
        </div>
        <div className="cards"> 
            <h3>ingreso</h3>
            <p className="cardIngresos">{"$"+ totalIngresos}</p>
        </div>
        <div className="cards"> 
            <h3>gastos</h3>
            <p className="cardGastos">{"$"+totalGasto}</p>
        </div>
        <div className="cards"> 
            <h3>ahorro</h3>
            <p className="cardAhorro">{"$"+totalAhorros}</p>
        </div>
        </>
    )
}