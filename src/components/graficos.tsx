"use client"
import React from "react"
import Style  from "./grafico.module.css"
import { useTransacciones } from "./context"
import { LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,Legend,PieChart,Pie,Cell} from "recharts"

const COLORS = ["#0088FE","#00C49F","#FFBB28","#FF8042"]

export default function Graficos (){
    const {transacciones}= useTransacciones();
    
    const dataLineal = transacciones.map((t,i)=>({
        name:`T ${i + 1}`,
        ingresos: t.categoria === "ingresos" ? parseFloat(t.monto) : 0,
        gastos : t.categoria === "gastos" ? parseFloat(t.monto) : 0,
    }))

    const gastos = transacciones.filter((t)=>t.categoria==="gastos");

    const dataCircular = gastos.reduce((acc,t)=>{
        const existente = acc.find((item)=>item.name===t.descripcion)
        if (existente){
            existente.value += parseFloat(t.monto)
        }else{
            acc.push({name:t.descripcion,value: parseFloat(t.monto)})
        }
        return acc
    } , [] )

    return( 
    <>
    <div className={Style.graficoLineal}>
        <h3 className={Style.tituloGrfLineal}>ingresos vs gastos</h3>
        <LineChart width={800} height ={340} data={dataLineal}>
        <catartesianGrid strokeDasharray ="3 3"/>
        <XAxis dataKey="name"/>
        <YAxis/>
        <Tooltip/>
        <Legend/>
        <Line type="monotone" dataKey="ingresos" stroke="#82ca9d"/>
        <Line type="monotone" dataKey= "gastos"  stroke="#ff7300"/>
        </LineChart>
    </div>

    <div className={Style.graficoDistribucion}>
        <h3>gastos por categorias</h3>
        <PieChart width={400} height={300}>
            <Pie data={dataCircular} cx={200} cy={150} labelLine={false} label={({name,percent})=>`${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={120} fill="#8884d8" dataKey="value">
                {dataCircular.map((_,index)=>(
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <Tooltip/>
            <Legend/>
        </PieChart>

    </div>
    </> )
}