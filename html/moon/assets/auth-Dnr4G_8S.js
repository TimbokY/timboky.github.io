import{ap as o}from"./index-BKST5BK-.js";const l=(a,t)=>o.post("/api/v1/auth/login",{username:a,password:t}),s=()=>o.post("/api/v1/auth/logout").catch(()=>null);export{s as a,l};
