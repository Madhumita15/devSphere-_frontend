export type RegisterType = {
    name: string,
    email: string,
    password: string,
    phone: string,
}

export type UserType = {
    name: string,
    bio: string,
    phone: string,
}


export type RegisterFormType = {
    name: string,
    email: string,
    password: string,
    phone: string,
    profile_image?: File | null
}

export type LoginType = {
    email: string,
    password: string,
    
}

export type VerifyEmailType = {
    email: string,
    otp: string,
    
}