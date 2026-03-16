import { headers } from "next/headers";
import pool from "../../../lib/db";

export async function POST(req){
    try{
        const body = await req.json();
        const {descripcion,monto,categoria,date} = body;
        const result = (await pool.query("INSERT INTO finanzas (descripcion,monto,categoria,date) VALUES($1,$2,$3,$4) RETURNING *",[descripcion,monto,categoria,date]))
        
        return new Response(JSON.stringify(result.rows[0]),{
            status:201,
            headers:{"content-type": "application/json"},
        })
    }catch(error){
        console.error(error)
        return new Response(JSON.stringify({error:"error al guardar los datos"}),{status:500},)
    }
}

export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM finanzas ORDER BY date DESC");
    return new Response(JSON.stringify(result.rows), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error al obtener datos:", error);
    return new Response(
      JSON.stringify({ error: "Error al obtener los datos" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}