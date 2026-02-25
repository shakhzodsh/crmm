import { Route, Routes} from "react-router-dom"
import {PATH} from "../components"
import { DashboardRoute, Groups, Rooms, Stacks, Students, Teachers } from "../pages/"
import { Header, Sitebar } from "../modules"
import { useContext } from "react"
import { Context } from "../context/Context"
import { DashboardHome } from "../pages"

const DashboardRoute = () => {
    const {collepsed} = useContext(Context)
    const list = [
        {id: 1, path: PATH.home, element: <DashboardHome/>},
        {id: 2, path: PATH.stacks, element: <Stacks/>},
        {id: 3, path: PATH.stacksMore, element: <StacksMore/>},
        {id: 4, path: PATH.stacksCreate, element: <StacksCrud/>},
        {id: 5, path: PATH.stacksUpdate, element: <StacksCrud/>},
        {id: 6, path: PATH.groups, element: <Groups/>},
        {id: 7, path: PATH.teachers, element: <Teachers/>},
        {id: 8, path: PATH.students, element: <Students/>},
        {id: 9, path: PATH.rooms, element: <Rooms/>},
    ]
    return(
        <div className="flex">
            <Sitebar/>
            <div className="w-[78%] h-screen overflow-y-auto">
                <Header/>
                <Routes>{list.map(item => <Route key = {item.id} path= {item.path} element={item.element}/>)} </Routes>
            </div>
        </div>
    )
}

export default DashboardRoute