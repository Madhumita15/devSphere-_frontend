export interface UserInterface{
    name: string;
    email: string;
    password: string;
    profile_image: string;
    phone: string;
    _id: string


}

export interface InitialStateInterface{
    error: {
        login: string | null,
        register: string | null,
        logout: string | null,
        verifyEmail:string| null,
        logoutAll: string | null
    },
    loading: {
        login: boolean,
        register: boolean,
        logout: boolean,
        verifyEmail: boolean,
        logoutAll: boolean 
    },
    user: UserInterface | null,
    accessToken: string | null,
    // role: string | null
}