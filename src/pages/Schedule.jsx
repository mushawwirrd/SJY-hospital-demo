import Table from "../components/Table/Table"

export default function Schedule({ data }) {

    const columns = [
        {
            title: "Dokter",
            propertie: "nama",
            render: (dr) => (
                <div className="p-2">

                    <div className="flex flex-col items-center justify-center ">

                        <div className=" overflow-hidden rounded-lg flex items-start object-cover h-24 w-24">
                            <img src={dr.foto} alt={dr.nama} />
                        </div>

                        <div className="mt-1">
                            <p className="text-sm font-medium"> {dr.nama}</p>
                        </div>

                    </div>

                    {/* <div className="  bg-white/20 backdrop-blur-sm p-1">
                    </div> */}

                </div>
            )
        },
        { title: "Specialis", propertie: "specialis" },
        { title: "Jam", propertie: "jam" },
        { title: "Hari", propertie: "tanggal" }
    ]

    if (!data) return null

    return (
        <section>
           <div className="pb-6 mx-5 lg:mx-20">
            
            <div>
                <Table data={data.list} columns={columns} />
            </div>

            </div> 

        </section>
    )
}
