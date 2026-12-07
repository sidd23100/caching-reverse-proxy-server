import { app } from "./src/app.js";


app.listen(process.env.PORT, (error) => {
    if(error) throw error

    console.log(`Express Server Starts On : ${process.env.PORT}` )
})