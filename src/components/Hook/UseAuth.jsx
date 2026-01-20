import { use } from "react"
import { AuthContext } from "../../contexts/AuthContext"

const useAuth=()=>{
    const Authinfo = use(AuthContext)
    return Authinfo ;
}
export default useAuth