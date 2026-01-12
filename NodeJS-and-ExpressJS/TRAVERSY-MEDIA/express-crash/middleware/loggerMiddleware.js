const logger = (req, res, next) => {
    console.log(`${req.metod} ${req.protocol}://${req.get('host')}${req.originalUrl}`);
    next();
}

export default logger;