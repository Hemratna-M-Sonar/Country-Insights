export const errorHandler = (err, req, res, next) => {
    console.error("Error occured:", err);


    res.status(502).json({
        status: 502,
        message: "Bad gateway"
    })

}