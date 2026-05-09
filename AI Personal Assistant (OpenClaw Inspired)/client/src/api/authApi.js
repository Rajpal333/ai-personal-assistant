import api from "./axios"

/* REGISTER */

export const registerUser = async(data)=>{

return api.post("/auth/register",data)

}

/* VERIFY REGISTER OTP */

export const verifyRegisterOtp = async(data)=>{

return api.post("/auth/verify-register-otp",data)

}

/* LOGIN */

export const loginUser = async(data)=>{

return api.post("/auth/login",data)

}

/* VERIFY LOGIN OTP */

export const verifyLoginOtp = async(data)=>{

return api.post("/auth/verify-login-otp",data)

}

/* FORGOT PASSWORD */

export const forgotPassword = async(email)=>{

return api.post("/auth/forgot-password",{email})

}

/* RESET PASSWORD */

export const resetPassword = async(email,otp,newPassword)=>{

return api.post("/auth/reset-password",{

email,
otp,
newPassword

})

}
