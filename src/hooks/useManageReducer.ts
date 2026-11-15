import { manageReducer, reducerInitialState } from "@/reducer/manageReducer"
import { useReducer } from "react"


export const useManageReducer = ()=>{
    const [state, dispatch] = useReducer(manageReducer, reducerInitialState)
    return {state, dispatch}
}