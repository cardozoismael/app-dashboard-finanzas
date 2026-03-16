"use client"
import { useTransacciones } from "@/components/context"
import "@/app/ingresos/ingresos.css"
export default function ahorro (){

    const {transacciones}= useTransacciones()

    const ahorro = transacciones.filter((t)=>t.categoria ==="ahorros")
    const totalAhorrado = ahorro.reduce((acc,t)=>acc+ parseFloat(t.monto),0)
return <>
    <h1 className="titulo-ingresos">seccion de ahorros</h1>
    <div className="conteiner-ingresos">
            <table className="conteiner-tabla">
            <tr>
                <td className="tbl-seccion">creado</td>
                <td className="tbl-seccion">categoria</td>
                <td className="tbl-seccion">descripcion</td>
                <td className="tbl-seccion">monto</td>
            </tr>
            <tbody>
            {ahorro.map((i,index)=>(
            <tr key={index}>
                <td className="tbl-agregada">{i.date}</td>
                <td className="tbl-agregada">{i.categoria}</td>
                <td className="tbl-agregada">{i.descripcion}</td>
                <td className="tbl-agregada">{"$"+i.monto}</td>
            </tr>
            ))
            }
            <tr className="linea-total"> 
                <td></td>
                <td>total</td>
                <td></td>
                <td>{"$"+totalAhorrado}</td>
            </tr>
            </tbody>
                
        </table>
    </div>
    </>
}