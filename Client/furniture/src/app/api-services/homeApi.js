import axios from "axios";



 let apiBaseurl = process.env.NEXT_PUBLIC_API_URL;


let categoryApi = () => {
  return axios
    .get(`${apiBaseurl}/home/getcategory`)
    .then((res) => res.data)
    .then((finalRes) => finalRes.categoryData)
   .catch((err) => {
  console.error("Error fetching category:", err.message || err);
  return [];
});
};
 



let productApi = (pid) => {
  return axios
    .get(`${apiBaseurl}/home/getproduct/${pid}`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};
 

let allproductApi = (id) => {
  return axios
    .get(`${apiBaseurl}/home/allproduct/${id}`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
    .catch((err) => {
      console.error("Error fetching product:", err);
      return [];
    });
};



let bestSellingApi = () => {
  return axios
    .get(`${apiBaseurl}/home/bestselling`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
   .catch((err) => {
  console.error("Error fetching category:", err.message || err);
  return [];
});
};



let topRatedApi = () => {
  return axios
    .get(`${apiBaseurl}/home/toprated`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
   .catch((err) => {
  console.error("Error fetching category:", err.message || err);
  return [];
});
};







  
 
let reviewData = () => {
  return axios
    .get(`${apiBaseurl}/review/viewreview`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
   .catch((err) => {
   return [];
});
};
    
    
   

let sliderData = () => {
  return axios
    .get(`${apiBaseurl}/webslider/viewwebslider`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
   .catch((err) => {
   return [];
});
};



let faqData = () => {
  return axios
    .get(`${apiBaseurl}/webfaq/viewwebfaq`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes.companyData
    
    })
   .catch((err) => {
   return [];
});
};



let whychooseData = () => {
  return axios
    .get(`${apiBaseurl}/whychooseweb/viewwhychooseweb`)
    .then((res) => res.data)
    .then((finalRes) => {
      
     return finalRes
    
    })
   .catch((err) => {
   return [];
});
};













export { categoryApi, productApi,allproductApi, bestSellingApi, topRatedApi, reviewData, sliderData, faqData, whychooseData };