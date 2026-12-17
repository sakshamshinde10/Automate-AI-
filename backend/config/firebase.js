import { initializeApp, cert } from 'firebase-admin/app'; 
import servicerAccount from "../serviceAccountKey.json" with {type: "json"}


export const app = initializeApp({
    credential: cert(servicerAccount)
})

