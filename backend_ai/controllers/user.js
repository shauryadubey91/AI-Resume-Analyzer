const UserModel = require('../models/user');

exports.register = async (req, res) => {
    try {
        console.log("REQ BODY:", req.body);

        const { name, email, photoUrl } = req.body;

        if (!name || !email) {
            return res.status(400).json({ message: "Name and Email required" });
        }

        const userExist = await UserModel.findOne({ email });

        if (!userExist) {
            const newUser = new UserModel({ name, email, photoUrl });
            await newUser.save();

            return res.status(200).json({
                message: "User Registered Successfully",
                user: newUser
            });
        }

        return res.status(200).json({
            message: "Welcome Back",
            user: userExist
        });

    } catch (err) {
        console.log("ERROR:", err);
        return res.status(500).json({
            message: err.message || "Server Error"
        });
    }
};