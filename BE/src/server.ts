import { app } from "./app";
import http from 'http'


const PORT=Number(process.env.port?? 3000)


const server=http.createServer(app)

server.listen(PORT,()=>{
    console.log(`Listening on port ${PORT}`)
})

const shutdown = (signal: string) => {
  console.log(`${signal} received. Shutting down...`);
  server.close(() => process.exit(0));
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));