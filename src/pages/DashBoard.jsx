import {useNavigate} from 'react-router-dom'
import { auth } from '../auth/Auth'

export default function DashBoard(){
    const navigate = useNavigate()

    function handleLogout(){
        auth.logout(() => navigate('/'))
    }

    return(
       <>
            <h1>DashBoard</h1>
            <button onClick={handleLogout}>logout</button>
       </>
    )
}