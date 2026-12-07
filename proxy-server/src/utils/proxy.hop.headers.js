// block list of standard 9110 hop by hop headers
const hopbyhopHeaders = new Set([
    'connection',
    'keep-alive',
    'proxy-authenticate',
    'proxy-authorization',
    'te',
    'trailer',
    'transfer-encoding',
    'upgrade',
    'proxy-connection'
])


const stripHopByHopHeaders = (headers) => {

    const cleanHeaders = {}
    const dynamicBlockList = new Set()

    // read the values of incomming connection header
    const connectionHeader = headers['connection']

    // check the connection header exists if yes - split the values by comma (,) of connectionHeaders (return data into  an array)
    if (connectionHeader) {
        const values = Array.isArray(connectionHeader) ? connectionHeader.join(',') : connectionHeader
        // Trim whitespace and convert each token to lowercase.
        for (const token of values.split(',')) {
            const normalized = token.trim().toLowerCase()
            // Store these extracted names in a temporary dynamic blocklist.
            if (normalized) {
                dynamicBlockList.add(normalized)
            }
        }
    }

    // Filter All Incoming Headers
    for (const [key, value] of Object.entries(headers)) {
        // Normalize the header name to lowercase for case-insensitive matching.
        const lowerkey = key.toLowerCase()
        // heck if the header name exists in either the static blocklist or the dynamic blocklist.
        // • If it matches either list, discard it.
        // • If it does not match, copy the header into a clean set of outgoing headers.
        if (!hopbyhopHeaders.has(lowerkey) && !dynamicBlockList.has(lowerkey)) {
            cleanHeaders[key] = value
        }
    }
    return cleanHeaders
}


export { stripHopByHopHeaders }