import { users } from "../fake_data.js"

const getAllUsers = async(req, res) => {
    res.status(200)
    .set({
        'content-type' : 'application/json'
    })
    .json({
        'message' : 'Successfully',
        data : users
    })
}

export { getAllUsers }