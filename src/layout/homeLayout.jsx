import { Outlet } from 'react-router-dom'

function Homelayout() {
    return (
        <>
            <main>
                <Outlet />
            </main>
        </>
    )
}

export default Homelayout