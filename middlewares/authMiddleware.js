const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try{
        //console.log("beofre change: ")
        //console.log(req.body)
        const token = req.headers.authorization.split(' ')[1];

        const decodedToken = jwt.verify(token, process.env.SECRET_KEY); //{userId: user._id}

        // console.log("Verification successful")
        // console.log("yaha par tera docoded toke hai: " + decodedToken) // This works!
    
        // Please dont change <3
        req.user = decodedToken;

        next();
    }catch(error){
        res.send({
            message: error.message,
            success: false
        });
    }
}