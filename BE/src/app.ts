import express, { Request, Response } from 'express'

export const app=express()

app.get('/health',(_req:Request,res:Response)=>{
    
     res.status(200).json({status:'ok'})
})



app.use((req,res)=>{
     res.status(404).send('Invalid request, no such route found')
     
})

