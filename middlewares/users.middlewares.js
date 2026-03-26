const testSecurity = (req, res, next) => {
    req.user = {
        name: "test pass"
    }
    next()
}  

export {
    testSecurity
}