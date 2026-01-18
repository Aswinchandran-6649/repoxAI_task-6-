import CommonApi from "./commonApi"

 const server_url="http://localhost:3000"

 export const addEmployee =async(reqbody)=>{
    return await CommonApi('POST',`${server_url}/add-employee`,reqbody)
 }
 export const getEmployee =async()=>{
    return await CommonApi('GET',`${server_url}/get-employees`)
 }
export const deleteEmployee = async (id) => {
  return await CommonApi('DELETE',`${server_url}/employees/${id}`);
};
export const getSingleEmployee = async (id) => {
  return await CommonApi('GET', `${server_url}/employee/${id}`);
};
export const updateEmployee = async (id, data) => {
  return await CommonApi('PUT', `${server_url}/update-employee/${id}`, data);
};