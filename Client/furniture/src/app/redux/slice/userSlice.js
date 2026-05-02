const { createSlice } = require("@reduxjs/toolkit");
import Cookies from "js-cookie";




export let userSlice = createSlice({
  name: "user",
  initialState: {
    user: Cookies.get("USER") ? JSON.parse(Cookies.get("USER")) : null,
    token:Cookies.get("TOKEN") ?? ''
  },
   reducers:{

   userData:function(state, reqbody ){
   let {payload} = reqbody
    state.user = payload.user
    state.token = payload.token
    Cookies.set("USER", JSON.stringify(state.user))
      Cookies.set("TOKEN", state.token )
   },

  logOut:function(state){
    state.user = null
     state.token= ''
    Cookies.remove("USER")
    Cookies.remove("TOKEN")
   }





   }
  
});

export default userSlice.reducer;
export let {userData, logOut} = userSlice.actions;
