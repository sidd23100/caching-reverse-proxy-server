class appError extends Error{
    constructor(statusCode, message = "something went wrong", data = {}){
        super(message)
        this.statusCode = statusCode
        this.data = data
        this.success = false

        if(Error.captureStackTrace){
            Error.captureStackTrace(this, this.constructor)
        }
    }
}


export { appError }