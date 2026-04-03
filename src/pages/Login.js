import axios from "axios"
import { useEffect, useState } from "react"



export default function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoad] = useState(false)
    const [error,setError] = useState(null)


    
    async function login(e) {
        e.preventDefault()
        setLoad(true)
        try {
            const log = await axios.post('http://127.0.0.1:8000/api/login', { email, password })
                .then(res => {
                    const token = res.data.token
                    localStorage.setItem('token', token)
                    window.location.href = "/profile"
                }
                )
        } catch (err) {
            setError(err.message)
        } finally {
            setLoad(false)
        }
    
    }


    return (
        <div style={{ backgroundColor: 'lightblue', padding: '50px' }}>
            <center>
                <h2>Login</h2>
                <br/>
                <form onSubmit={login} style={{ backgroundColor: 'white', padding: '20px', width: '300px', border: '1px solid black' }}>
                    <p>Email</p>
                    <input
                        placeholder="Email"
                        type="email"
                        style={{ padding: '5px', marginBottom: '10px' }}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <br/>
                    <p>Password</p>
                    <input
                        placeholder="Password"
                        type="password"
                        style={{ padding: '5px', marginBottom: '10px' }}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <br/><br/>
                    <button style={{ backgroundColor: 'blue', color: 'white', padding: '10px 20px' }}>
                        {loading ? "loading..." : "login"}
                    </button>
                    <br/><br/>
                    <span style={{ color: 'red' }}>{error ? "kayn chi 7aja ghalta flcode dyalk !!" : ""}</span>
                </form>
            </center>
        </div>
    );
}