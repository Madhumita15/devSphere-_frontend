

import { NextRequest, NextResponse } from "next/server";

export async function proxy(request:NextRequest){
    const {pathname} = request.nextUrl
    console.log("pathname", pathname)
    const token = request.cookies.get("accessToken")?.value
    console.log("token", token)

    if(!token && pathname === "/"){
        return NextResponse.next()
    }

    const publicRoute = ["/login", "/register", "/verify-email"]
    const isPublicRoute = publicRoute.includes(pathname)

    if(!isPublicRoute && !token){
        return NextResponse.redirect(new URL("/login", request.url))
    }

    if(token && isPublicRoute){
        return NextResponse.redirect(new URL("/organizations", request.url))
    }


    const protectedRoute = ["/join-organization", "/create-organization", "/onboardingPage", "/organizations"]
    const isProtectedRoute = protectedRoute.includes(pathname)
    if(!token && isProtectedRoute){
        return NextResponse.redirect(new URL("/login", request.url))

    }

    if(!token && pathname.startsWith("/organization/")){
         return NextResponse.redirect(new URL("/login", request.url))

    }

    return NextResponse.next()
}

export const config ={
    matcher: [
        "/",
        "/login",
        "/register",
        "/organization/:path*",
        "/verify-email",
        "/join-organization",
        "/onboardingPage", 
        "/organizations"

    ]
}