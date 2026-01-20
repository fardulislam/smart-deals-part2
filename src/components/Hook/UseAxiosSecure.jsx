import axios from "axios";
import useAuth from "./UseAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const instance = axios.create({
  baseURL: "http://localhost:3000",
});
const UseAxiosSecure = () => {
  const { user , signOutUser} = useAuth();
  const navigate = useNavigate()
  // set token in the header for all the api call using useaxiossecure hook //
  useEffect(() => {
    // request interceptor //
    const requestInterceptor = instance.interceptors.request.use((config) => {
      console.log(config);
      const token = user.accessToken;
      if(token){
        config.headers.authorization = `Bearer ${token}`;
      }
      
      return config;
    });
    // response interceptor//

    const responseInterceptor = instance.interceptors.response.use(res=>{
      return res;
    },err=>{
    const status = err.status;
    if(status === 401 || status === 403){
      console.log('logout the user for bed request')
           signOutUser()
           .then(()=>{
            navigate('/register')
           })
    }
    })

    return ()=>{
      instance.interceptors.request.eject(requestInterceptor)
      instance.interceptors.response.eject(responseInterceptor)
    }
  }, [user ,signOutUser,navigate]);
  return instance;
};
export default UseAxiosSecure;
