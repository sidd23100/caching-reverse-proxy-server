import http from 'http'
import { stripHopByHopHeaders } from '../utils/proxy.hop.headers.js'


const sendRequest = (req) => {


    const forwaredHeaders = stripHopByHopHeaders(req.headers)
    delete forwaredHeaders.host
    // move this constants into a seperate configuration file later. 
    const option = {
        hostname: process.env.ORIGIN_HOST,
        port: process.env.ORIGIN_PORT,
        path: req.url,
        method: req.method,
        headers: {
            ...forwaredHeaders,
            'x-Forwarded-For': req.socket.remoteAddress,
            'x-Forwarded-Proto': 'http',
            'x-Forwarded-Host': req.headers.host
        }
    }


    return new Promise((resolve, reject) => {
        const request = http.request(option, resolve)

        // NOTE - request.setTimeout() detects socket inactivity
        request.setTimeout(3000, () => {
            const error = new Error('Origin TimeOut')
            error.statusCode = 504
            request.destroy(error)
        });

        request.on('error', reject)

        req.pipe(request)
    })
}

export { sendRequest }