import axios from "axios";

const baseUrl = 'http://localhost:8000/'

export const getCategories= async()=>{
    try {
        const resp = await axios.get(baseUrl+'categories')
        return resp.data
    } catch (error) {
        console.log(error);
        
    }
}
export const getProducts= async(categId)=>{
  console.log(categId);
  
    try {
        const url= categId ? baseUrl+`products/${categId}`  : baseUrl+`products`
        const resp = await axios.get(baseUrl+'categories')
        return resp.data
    } catch (error) {
        console.log(error);
        
    }
    }