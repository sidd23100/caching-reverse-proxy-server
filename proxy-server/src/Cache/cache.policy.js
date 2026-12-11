// Responsible for deciding whether a request or response is eligible for caching.

// For example:
// - Only cache GET requests initially.
// - Don't cache requests with authorization.
// - Don't cache responses with Cache-Control: no-store.
// - Consider response status codes.


const isRequestCacheEligible = (req) => {

    // if the method of request is not GET

    if(req.method !== 'GET'){
        return false
    }

    // avoid user's authorization details to cache
    if(req.headers.authorization){
        return false
    }

    const cacheControl = req.headers['cache-control'] || ' '

    // no-cache = Don't store this request or response in the cache..
    // no-store = A stored response must be revalidated with the origin before reuse.  
    if(cacheControl.includes('no-cache') || cacheControl.includes('no-store')){
        return false
    }

    return true

}

const isResponseCacheEligible = (res) => {
    if(res.statusCode !== 200){
        return false
    }

     const cacheControl = res.headers['cache-control'] || ' '

      if(cacheControl.includes('private') || cacheControl.includes('no-store')){
        return false
    }

    if(res.headers['set-cookies']){
        return false
    }

    if(res.headers['vary'] === '*'){
        return false
    }

    return true

}

export { isRequestCacheEligible, isResponseCacheEligible }