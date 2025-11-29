export default function Header({ data }) {


    if (!data) return null

    return (
        <section>

            <div className=" pt-6 mx-5 lg:mx-20">

                <div>

                    <div className="relative overflow-hidden rounded-xl mb-8 lg:mx-20">

                        <div className="flex flex-col justify-center object-cover md:h-72">
                            <img src={data.banner} alt={data.rs} />
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 bg-black/20 backdrop-blur-md  p-3">
                            <h2 className="font-medium text-white text-lg lg:text-xl">Selamat Datang Di {data.rs} </h2>
                            <h2 className="text-white text-sm">{data.tagline}</h2>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}
