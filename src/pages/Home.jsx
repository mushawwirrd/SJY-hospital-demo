import { useEffect, useState } from "react"

function Home() {
    const [dokter, setDokter] = useState([])

    const getDokter = async () => {

        try {
            const res = await fetch("http://localhost:3005/dokter/lihat-public", {
                credentials: "include"
            })

            const data = await res.json()

            setDokter(data)

           

        } catch (error) {
            console.error(error)
            setMessage("Server Error")
        }
    }

    useEffect(() => {
        getDokter()
    }, [])

    return (
        <div>
            
            <div>
                {dokter.map(d => (
                    <div key={d.id}>
                        <img src={`http://localhost:3005/${d.filePath}`} alt="" />
                        <p>{d.nama}</p>
                        <p>{d.jam}</p>


                    </div>
                ))}
            </div>

        </div>

    )
}

export default Home

