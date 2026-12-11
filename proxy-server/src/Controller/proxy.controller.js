import { extractCacheKey } from "../Cache/cache.key.js"
import { isRequestCacheEligible, isResponseCacheEligible } from "../Cache/cache.policy.js"
import { cache } from "../Cache/cache.store.js"
import { sendRequest } from "../Services/proxy.service.js"
import { stripHopByHopHeaders } from "../utils/proxy.hop.headers.js"

const receivedResponse = async (req, res) => {


    try {
        const result = await sendRequest(req)

        // cache hit
        if(result.source === 'cache'){
            console.log('data from cache')
            const cacheResponsed = result.response

            res.writeHead(cacheResponsed.statusCode, cacheResponsed.headers)
            return res.end(cacheResponsed.body)
        }


        // cache miss
        const response = result.response

        const receivedHeaders = stripHopByHopHeaders(response.headers)
        
        // convert the res stream into buffer
        const chunks = []

        await new Promise((resolve, reject) => {
            response.on('data', (chunk) => {
                chunks.push(chunk)
            })
            response.on('end', resolve)
            response.on('error', reject)
        })

        const data = Buffer.concat(chunks)

        const isResponseEligible = isResponseCacheEligible(response)
        const isRequestEligible = isRequestCacheEligible(req)

        // store the cache
        if (isResponseEligible && isRequestEligible) {
            const cacheKey = extractCacheKey(req)
            console.log('response key : ' , cacheKey)

            cache.set(cacheKey, {
                statusCode : response.statusCode,
                headers : receivedHeaders,
                body : data
            })
        }

            res.writeHead(response.statusCode, receivedHeaders)
            res.end(data)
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