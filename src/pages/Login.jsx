import {useNavigate, Link} from 'react-router-dom'
import { auth } from '../auth/Auth'
export default function Login(){
    const navigate = useNavigate()

    function handleLogin(){
        auth.login(() => navigate('/dashboard'))
    }

    return(
        <>
        
            <h1>Login</h1>

            <button onClick={handleLogin}>Login</button>

            <button onClick={() => navigate('/register')}>Registrar-se</button>
        </>
    )
}