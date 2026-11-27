import type { NextConfig } from "next";
const nextConfig: NextConfig = {
 async redirects() {
  return [
   {source:"/privacy",destination:"/privacy-policy",permanent:true},
   {source:"/terms",destination:"/terms-of-service",permanent:true},
   {source:"/solutions",destination:"/services",permanent:false},
   {source:"/product",destination:"/technology",permanent:false},
   {source:"/pricing",destination:"/contact",permanent:false},
   {source:"/institutions",destination:"/#institutions",permanent:false},
   {source:"/teacher",destination:"/services#academics",permanent:false},
   {source:"/edtech",destination:"/technology",permanent:false},
  ];
 },
};
export default nextConfig;
