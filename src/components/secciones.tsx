"use client"
import { useState } from "react"
import { useTransacciones } from "./context"
import Link from "next/link"

export default function secciones (){

const [usuario,setUsuario]=useState("")
const [foto,setFoto]=useState("robot")

const [formulario,setFormulario]= useState(false)
const [logueado,setLoguado]=useState(false)
const {setTransacciones}=useTransacciones()

const imagen = function(){
    if(foto ==="hombre"){return "avatarHombre.png"}
    if(foto === "mujer"){return "avatarMujer.png"}
    if(foto =="robot"){return "avatarRobot.png"}
}



const hadleSubmit = async (e)=>{
    e.preventDefault();
    const nuevaTransaccion = {
        descripcion: e.target.descripcion.value,
        monto: parseFloat(e.target.monto.value),
        categoria:e.target.categoria.value,
        date:new Date().toLocaleDateString()
    }
try{
    const res = await fetch("../api/finanzas",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(nuevaTransaccion)
    })

    const data= await res.json()
    console.log("transaccion guardada:",data)


    setTransacciones((prev)=>[...prev,nuevaTransaccion])
    setFormulario(false)} catch(error){console.error("error al guardar"),error}
}



    return(
        <>
        <img className="fotoImg" src={imagen()} alt="foto de un robot " />
        <p>{usuario}</p>
        <div className="secciones">
            <Link href="/">
                <button className="seccion">resumen</button > 
            </Link>
            <Link href="/ingresos"> 
                <button className="seccion" >ingresos</button >
            </Link>
            <Link href="/gastos">
                <button className="seccion">gastos</button >
            </Link>
            <Link href="/ahorro">
                <button className="seccion">ahorro</button >
            </Link>
        </div>
        <button className="btn-sesion" onClick={()=>setFormulario(true)}>añadir transaccion</button>
        {
            formulario&&(<>

                <div className="overline"></div>
                <div className="formulario">
                    <button className="btn-cerrarForm" onClick={()=>setFormulario(false)}>x</button>
                    <h2 className="form-titulo">transaccion</h2>
                    <form  className="form" onSubmit={hadleSubmit}>
                    <input className="inp-form" type="text" name="descripcion" placeholder="descripcion" required />
                    <input className="inp-form" type="number" name="monto" placeholder="monto" required/>
                    <select className="inp-form" name="categoria"  required>
                        <option value="">categorias</option>
                        <option value="ingresos">ingresos</option>
                        <option value="gastos">gastos</option>
                        <option value="ahorros">ahorros</option>
                    </select>
                    <button type="submit" className="btn-form">añadir transaccion</button>
                    </form>
                </div>
            </>
        )}
        <button className="btn-sesion" onClick={()=>setLoguado(true)}>iniciar sesion</button>
        {
            logueado&& (<>
                <div className="overline"></div>
                <div className="formulario">
                    <button onClick={()=>setLoguado(false)} className="btn-cerrarForm">x</button>
                    <h2 className="titulo-registrarse">registrarse</h2>
                    <input onChange={(e)=>setUsuario(e.target.value)}  className="inp-logueado" type="text" placeholder="nombre" required/>
                    <select onChange={(e)=>setFoto(e.target.value)} className="inp-logueado"  required >
                        <option value="">genero</option>
                        <option value="hombre">hombre</option>
                        <option  value="mujer">mujer</option>
                    </select>
                        <button onClick={()=>setLoguado(false)} type= "submit"className="btn-registrarse">registrarme</button>
                
                </div>
            </>)
        }
        </>
    )
}