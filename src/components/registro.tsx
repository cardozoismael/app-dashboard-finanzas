"use client"
import Style from "./registro.module.css"
import { useTransacciones } from "./context"
import React from "react";

export default function Registros(){
    const {transacciones} = useTransacciones();

    const ingresos = transacciones.filter((t)=>t.categoria === "ingresos")
    const gastos= transacciones.filter((t)=>t.categoria === "gastos")

    return(
        <>
            <div className={Style.registroIngresos}>
                <h3 className={Style.tituloTbl}>datos de ingresos</h3>
                <table className={Style.tbl}>
                    <thead>
                    <tr className={Style.tblSeccion}>
                        <td>creado</td>
                        <td>descripcion</td>
                        <td>monto</td>
                    </tr>
                    </thead>
                    <tbody>
                    {
                        ingresos.slice().reverse().map((i,index)=>(
                            <tr key={index}>
                                <td>{i.date}</td>
                                <td>{i.descripcion}</td>
                                <td className={Style.iMonto}>{"$"+i.monto}</td>
                            </tr>
                           
                        ))
                    } 
                    </tbody>
                </table>
            </div>
            <div className={Style.registroGastos}>
                <h3 className={Style.tituloTbl}>datos de gastos</h3>
                <table className={Style.tbl}>
                    <thead>
                    <tr className={Style.tblSeccion}>
                        <td>creado</td>
                        <td>descripcion</td>
                        <td>monto</td>
                    </tr>
                    </thead>
                    <tbody>
                    {
                        gastos.slice().reverse().map((g,i)=>(
                            
                            <tr key={i}>
                                <td>{new Date(g.date).toLocaleDateString()}</td>
                                <td>{g.descripcion}</td>
                                <td className={Style.gMonto}>{"$"+g.monto}</td>
                            </tr>
                            
                        ))
                    }
                    </tbody>
                </table>
            </div>
        </>
    )
}