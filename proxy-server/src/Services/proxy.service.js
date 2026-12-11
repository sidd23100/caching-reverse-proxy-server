import http from 'http'
import { stripHopByHopHeaders } from '../utils/proxy.hop.headers.js'
import { isRequestCacheEligible } from '../Cache/cache.policy.js'
import { extractCacheKey } from '../Cache/cache.key.js'
import { cache } from '../Cache/cache.store.js'


const sendRequest = async(req) => {

    const eligible = isRequestCacheEligible(req)

    // if req is not eligible for caching then request froward to express server

    if (!eligible) {
       return {
        source : 'origin',
        response : await request(req)
       }
    }
    
    // generate a cache key 
    const cacheKey = extractCacheKey(req)
    // console.log('req key : ', cacheKey)

    // cache hit
    if(cache.has(cacheKey)){
        console.log('hit')
        return {
            source : 'cache',
            response : cache.get(cacheKey)
        }
    }

    // cache miss
    return {
        origin : 'origin',
        response : await request(req)
    }
}



const request = (req) => {
    
    const forwaredHeaders = stripHopByHopHeaders(req.headers)
    delete forwaredHeaders.host 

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