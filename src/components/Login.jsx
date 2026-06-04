import { useState } from "react"
import axios from "axios"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { addUser } from "../utils/userSlice"
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [email, setEmailId] = useState("virat@gmail.com")
  const [password, setPassword] = useState("virat123")
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogin = async () => {
    try {
      const res = await axios.post(BASE_URL + "/login", { email, password },
        { withCredentials: true })
      console.log(res.data)
      dispatch(addUser(res.data));
      return navigate("/");
    } catch (error) {
      console.error("Login error:", error)
    }
  }
  return (
    <div className="flex justify-center my-10 height-screen">
      <div className="card bg-base-300w-96 shadow-sm">
        <div className="card-body">
          <h2 className="card-title">Login </h2>
          <div>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Email</legend>
              <input type="email" className="input" value={email} placeholder="Type your email"
                onChange={(e) => setEmailId(e.target.value)} />

            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Password</legend>
              <input type="password" className="input" value={password} placeholder="Type your password"
                onChange={(e) => setPassword(e.target.value)} />

            </fieldset>
          </div>
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
