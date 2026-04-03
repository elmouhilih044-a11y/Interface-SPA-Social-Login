import axios from "axios"
import { useState } from "react"



function Register() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoad] = useState(false)
    async function Register(e) {



        e.preventDefault()
        setLoad(true)
        try {
            await axios.post('http://127.0.0.1:8000/api/register', {
                name, email, password
            }).then(res => {
                window.location.href = "/login"
            })

                .catch(error => console.log(error))

        } finally {
            setLoad(false)
        }
    }

    return (
        <div style={{ backgroundColor: 'lightgreen', padding: '50px' }}>
            <center>
                <h2>Register</h2>
                <br/>
                <form onSubmit={Register} style={{ backgroundColor: 'white', padding: '20px', width: '300px', border: '1px solid black' }}>
                    <p>Name</p>
                    <input
                        type="text"
                        style={{ padding: '5px', marginBottom: '10px' }}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <br/>
                    <p>Email</p>
                    <input
                        type="email"
                        style={{ padding: '5px', marginBottom: '10px' }}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <br/>
                    <p>Password</p>
                    <input
                        type="password"
                        style={{ padding: '5px', marginBottom: '10px' }}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <br/><br/>
                    <button style={{ backgroundColor: 'green', color: 'white', padding: '10px 20px' }}>
                        {loading ? "loading..." : "Register"}
                    </button>
                </form>
            </center>
        </div>
    );


}
export default Register