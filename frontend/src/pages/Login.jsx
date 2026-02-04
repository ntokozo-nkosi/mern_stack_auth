import axios from "axios"

export default function Login(){

    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            const apiUrl = import.meta.env.VITE_API_URL || "/api"
            const response = await axios.post(`${apiUrl}/auth/login`,
                {
                    username: event.target.username.value,
                    password: event.target.password.value,
                }, {
                    withCredentials: true,
                })

            const {success} = response.data

            if (success) {
                window.location = "/"
            }

        } catch (e) {
            alert(e.response.data.message)
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">username</label>
                <input type="text" name="username" id="username"/>
                <br />
                <label htmlFor="password">password</label>
                <input type="password" name="password" id="password" />
                <button>Sign up</button>
            </form>
        </>
    )
}