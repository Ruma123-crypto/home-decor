import axios from 'axios'
import { useEffect, useState } from "react"

const useProducts = () =>{
    const [products,setProducts]=useState([])
    const [error,setError]=useState(null)
    const [loading,setLoading]=useState(true)

    useEffect(()=>{
        axios('../Data.json')
        .then(data => setProducts(data.data))
      .catch(err => setError(err))
      .finally(() => setLoading(false))
    },[])

    return{products,error,loading}
}
export default useProducts