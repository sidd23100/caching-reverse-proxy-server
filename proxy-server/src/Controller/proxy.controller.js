import { sendRequest } from "../Services/proxy.service.js"
import { stripHopByHopHeaders } from "../utils/proxy.hop.headers.js"

const receivedResponse = async (req, res) => {

    
    try {
        const response = await sendRequest(req)
        const receivedHeaders = stripHopByHopHeaders(response.headers)

        res.writeHead(response.statusCode, receivedHeaders)
        response.pipe(res)
    }

    catch (error) {
        console.error('Proxy Error:', error.message)

        if (res.headersSent) {
            res.destroy(error)
            return
        }

        const statusCode = error.statusCode || 502

        res.writeHead(statusCode, {
            'content-type': 'application/json'
        })

        res.end(JSON.stringify({
            success: false,
            message: error.message || 'Proxy request failed'
        }))
    }

}


export { receivedResponse }