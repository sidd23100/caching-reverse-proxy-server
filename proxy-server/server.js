import { server } from "./src/app.js";


server.listen(process.env.PORT, () => {
    console.log(`Proxy Server Starts on : ${process.env.PORT}`)
})