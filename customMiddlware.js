const authMiddleware = (req, res, next) => {
    const isLoggedIn = true;

    if(!isLoggedIn) {
        return res.status(401).send("Not authorized")
    }
    next();
};
app.get("/profile", authMiddleware, (req, res) => {
    res.send("User Profile")
})

