import axios from "axios";


const apiClient=axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL,
    headers:{
        "Content-Type": "application/json",
    },

});

const TOKEN_KEY= "accessToken";

export const tokenStorage={
    getToken: ()=>localStorage.getItem(TOKEN_KEY),
    setToken:(token)=>localStorage.setItem(TOKEN_KEY,token),
    removeToken: ()=>localStorage.removeItem(TOKEN_KEY)
}

apiClient.interceptors.request.use((config)=>{
    const token= tokenStorage.getToken();
    if(token)
    {
        config.headers.Authorization= `Bearer ${token}`;
    }
    return config;
});

const handleRequest= async(requestFn)=>{
    try {
        const response= await requestFn();
        return response.data;
    } catch (error) {
        const message= error.response?.data?.message || error.message || "Something went wrong. Please try again.";
        throw{
            status: error.response?.status,
            message,
            data: error.response?.data
        };
        
    }

}

export const authService= {
    signUp:(payload)=>handleRequest(()=>apiClient.post("/auth/signup",payload)),
    verifyOTP: (payload)=>handleRequest(()=>apiClient.post("/auth/verify-otp",payload)),
    resendOTP: (payload)=>handleRequest(()=>apiClient.post("/auth/resend-otp",payload)),
    login: async({email,password})=>{
        const data= await handleRequest(()=>apiClient.post("/auth/login",{email,password}));
        const token= data?.accessToken ?? data?.data?.accessToken;
        if(token)
        {tokenStorage.setToken(token)}
        return data;
    },
    forgetPassword: (payload)=>handleRequest(()=>apiClient.post("/auth/forgot-password",payload)),
    resetPassword: (payload)=>handleRequest(()=>apiClient.post("/auth/reset-password",payload)),

}