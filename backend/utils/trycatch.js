
const trycatch= (handler)=>{
    return async(req,res,next)=>{
        try{
            await handler(req,res,next);
        }
        catch(err){
            console.error("TRYCATCH ERROR:", err);
            res.status(500).json({
                message: err.message
            })
        }
    }
}

export default trycatch;