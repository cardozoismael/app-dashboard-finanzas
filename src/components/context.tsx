"use client"
import {createContext ,useContext,useEffect,useState } from "react"

const TransaccionesContext = createContext(null)

export function TransaccionesProvider({ children }){

    const [transacciones,setTransacciones]=useState([]);

    useEffect(()=>{
        const fetchDatos = async()=>{
    try{
            const res =await fetch("/api/finanzas");
            const data = await res.json()
            setTransacciones(data)
        }
        catch(error){
            console.error("error al cargar transacciones",error);}
        };
    fetchDatos()
},[])


    
    
    return(
        <TransaccionesContext.Provider value={{transacciones,setTransacciones}}>
            {children}
        </TransaccionesContext.Provider>
        
);
}

export function useTransacciones(){
    return useContext(TransaccionesContext)
}