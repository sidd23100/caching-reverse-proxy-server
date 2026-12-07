import http from 'http'
import dotenv from 'dotenv'
import { receivedResponse } from './Controller/proxy.controller.js'

dotenv.config()
// const ORIGIN_PORT = 3000
// const ORIGIN_HOST = '127.0.0.1'

// const server = http.createServer((req, res) => {
    // const options = {
    //     hostname: ORIGIN_HOST,
    //     port: ORIGIN_PORT,
    //     method: req.method,
    //     path: req.url
    // }

    // const request = http.request(options, (response) => {

    //     res.writeHead(response.statusCode, response.headers)
    //     response.pipe(res)

    //     response.on('error', (error) => {
    //         throw error
    //     })

    // })

    
    //     req.pipe(request)
// })

const server = http.createServer(receivedResponse)


export { server }