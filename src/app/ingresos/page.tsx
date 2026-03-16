"use client"
import { useTransacciones } from "@/components/context"
import "@/app/ingresos/ingresos.css"

export default function ingresos(){
    const {transacciones} = useTransacciones()
    
    const ingresos = transacciones.filter((t)=>t.categoria === "ingresos")

    const total = ingresos.reduce((acc,t)=>acc+ parseFloat(t.monto),0)
    return <>
    <div>
        <h1 className="titulo-ingresos">seccion de ingresos</h1>
    </div>
        <div className="conteiner-ingresos">
        <table className="conteiner-tabla">
            <thead>
                <tr>
                    <td className="tbl-seccion">creado</td>
                    <td className="tbl-seccion">categoria</td>
                    <td className="tbl-seccion">descripcion</td>
                    <td className="tbl-seccion">monto</td>
                </tr>
            </thead>
            <tbody >
            {ingresos.map((i,index)=>(
                
                    <tr key={index}>
                        <td className="tbl-agregada">{i.date}</td>
                        <td className="tbl-agregada">{i.categoria}</td>
                        <td className="tbl-agregada">{i.descripcion}</td>
                        <td className="tbl-agregada">{"$"+i.monto}</td>
                    </tr>
                    
                
            ))
            }    
            </tbody>
                <tr className="linea-total">
                    <td></td>
                    <td>total</td>
                    <td></td>
                    <td>{"$"+total}</td>
                </tr>

        </table>  
    </div>
</>
}