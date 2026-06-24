import { LogIn, LogOut, UserRound } from "lucide-react"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import auth from "../appwrite/auth"
import { logoutStore } from "../store/authSlice"
import { useNavigate } from "react-router"

export default function Dropdown() {
    const { isAuthenticated } = useSelector(state => state.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const logoutHandler = async () => {
        try {
            await auth.logoutUser()
            dispatch(logoutStore())
        }
        catch (error) {
            console.log('error logging out user: ', error)
        }
    }

    return (
        <div className="group flex items-center">
            <div
                className=" overflow-hidden w-0 opacity-0 transition-all duration-300 ease-out group-hover:w-[120px] group-hover:opacity-100">
                {isAuthenticated ? (
                    <button
                        className=" flex h-11 w-[120px] items-center gap-3 rounded-full border border-white/10 bg-[rgba(18,18,22,0.92)] px-4 whitespace-nowrap" 
                        onClick={logoutHandler}>
                        <LogOut size={16} className="text-[#ff7b7b]" />
                        <span className="text-[#ff7b7b]">Logout</span>
                    </button>
                ) : (
                    <button
                        className=" flex h-11 w-[120px] items-center gap-3 rounded-full border border-white/10 bg-[rgba(18,18,22,0.92)] px-4 whitespace-nowrap "
                        onClick={() => navigate('/auth')}>
                        <LogIn size={16} className="text-[#7EE8C1]" />
                        <span className="text-[#7EE8C1]">Login</span>
                    </button>
                )}
            </div>

            <button
                className=" flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-all duration-300 group-hover:opacity-0 group-hover:scale-90">
                <UserRound size={18} className="text-white" />
            </button>
        </div>
    )
}

