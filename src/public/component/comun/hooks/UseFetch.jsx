
import { useEffect } from "react";
import { useState } from "react"

export const UseForm = () => {
    const [data, setData] = useState([]);
    const [error, setError] = useState(false)

    //secret key 
    const envs = import.meta.env;
    //llamada a la API
    const llamadaApi = async () => {
        try {
            const respuesta = await fetch(
                `${envs.VITE_URL_BASE_API}/rest/v1/producto?select=*`,
                {
                    method: "GET",
                    headers: {
                        apikey: envs.VITE_ACCESS_KEY,
                        //Authorization: `Bearer ${envs.VITE_URL_BASE_API}`
                    }
                },
            )
            if (!respuesta.ok) {
                throw "Error";
            }
            const datos = await respuesta.json();
            console.log("datos:", datos)
            setData(datos);
            setError(false);


        } catch (error) {
            //console.log("el fallo es:", error)
            setError(true);
            setData([]);
        };

    }
    useEffect(() => {
        llamadaApi();
    }, [])


    return (
        <div>
            {error == true ? (
                <p>No hay productos</p>
            ) : (
                data.map((producto) => {
                    return (
                        <div key={producto.id}>
                            <p>{producto.nombre} - {producto.descripcion}</p>
                            <p></p>
                        </div>
                    )
                })
            )}
        </div>

    )
}
