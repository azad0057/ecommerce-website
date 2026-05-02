import axios from "axios";

const apiBaseurl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/web";




let allproductDetailApi = (slug) => {
  return axios
    .get(`${apiBaseurl}/webproduct/viewwebproduct/${slug}`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};

let getProductType = () => {
  return axios
    .get(`${apiBaseurl}/webproduct/getproducttype`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes.productTypeData
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};

let getProductbyType = (productType) => {
  return axios
    .get(`${apiBaseurl}/webproduct/getproductbytype/${productType}`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};





let getCategory = () => {
  return axios
    .get(`${apiBaseurl}/webproduct/getcategory`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};



let getsubCategory = () => {
  return axios
    .get(`${apiBaseurl}/webproduct/getsubcategory`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};

let getColour = () => {
  return axios
    .get(`${apiBaseurl}/webproduct/getcolour`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes.colourData
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};

let getMaterial = () => {
  return axios
    .get(`${apiBaseurl}/webproduct/getmaterial`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes.materialData
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};
















export { allproductDetailApi  , getCategory , getsubCategory , getColour , getMaterial, getProductType , getProductbyType} ;