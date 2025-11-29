import { useEffect, useState } from "react";
import Schedule from "./pages/Schedule";
import Header from "./pages/Header";

export default function App() {
  const [dokter, setDokter] = useState([])

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}dokter.json`)
      .then(res => res.json())
      .then(result => setDokter(result))
  }, [])


  return (
    <div>

      <header>
        <nav className=" bg-primary  text-white px-8 py-5 ">

          <div className="flex items-center justify-between">

            <p className="text-xl font-bold">SJY</p>

            <ul >


            </ul>

          </div>

        </nav>
      </header>
      
      <Header data={dokter.header} />
      <Schedule data={dokter.schedule} />

    </div>
  );
}
