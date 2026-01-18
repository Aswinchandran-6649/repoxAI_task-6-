import axios from "axios";
const CommonApi=async (httpMethod,url,reqbody,reqHeader)=>{
         
    const reqconfig={
        method:httpMethod,
        url,
        data:reqbody,
        headers:reqHeader
    }
    try {
        const response= await axios(reqconfig)
        return response
        // console.log(response);
        
    } catch (error) {
        return error
        // console.log(error);
        
    }
}
export default CommonApi