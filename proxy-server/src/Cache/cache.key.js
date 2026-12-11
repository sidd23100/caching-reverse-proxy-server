// Responsible for generating unique cache keys.

// For example:
// const cacheKey = `${req.method}:${req.url}`

// This distinguishes requests based on HTTP method and URL.


const extractCacheKey = (req) => {
    const cacheKey = `${req.method}:${req.url}`
    return cacheKey
}

export { extractCacheKey }