import { NavLink } from "react-router-dom"
import texture from "../../assets/concrete-wall-texture.webp"
import { DeleteUserData } from "../../Services/UserServices"

const MainPage = () => {

    const handleLogout = () => {
        DeleteUserData();
        window.location.reload();
    }

    return (
        <main
            style={{
                backgroundImage: `url(${texture}), linear-gradient(0deg, #140000 0.000%, #23071a 25.000%, #321a3a 50.000%, #402b4c 75.000%, #4d394e 100.000%)`
            }}
            className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-blend-overlay bg-cover bg-center font-sans"
        >
            <div className="bg-white/10 backdrop-blur-sm border border-white/60 p-12 rounded-sm shadow-[0_8px_32px_0_rgba(31,38,135,0.10)] max-w-lg w-full flex flex-col items-center gap-14">

                <h1 className="font-zalando text-3xl md:text-4xl font-bold text-white/80 tracking-tight">
                    Welcome to Quiz O' Plenty
                </h1>

                <div className="flex flex-col items-center gap-2 w-full">
                    <p className="text-sm md:text-lg font-medium italic tracking-wider text-white/60">
                        click the button below to start
                    </p>

                    <NavLink
                        to={"/start"}
                        className="px-10 py-3 rounded-sm bg-sky-200/20 hover:bg-sky-300/30 border border-blue-200/40 backdrop-blur-md text-white/80 font-semibold text-lg transition-colors duration-100 shadow-sm"
                    >
                        Start Quiz
                    </NavLink>
                </div>

                <button 
                    onClick={handleLogout}
                    className="group flex items-center gap-2 px-6 py-2 rounded-sm bg-black/20 hover:bg-red-500/20 border border-white/5 hover:border-red-400/30 transition-all duration-300"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-white/40 group-hover:text-red-200 transition-colors">
                        Log Out
                    </span>
                </button>

            </div>

        </main>
    )
}

export default MainPage