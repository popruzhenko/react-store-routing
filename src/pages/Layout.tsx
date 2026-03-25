import { Header } from "../components/Header"
import { Outlet } from "react-router-dom"

export const Layout = () => {
   return ( 
        <>
            <Header></Header>
            <main>
                <Outlet></Outlet>
            </main>
        </>
    )
}