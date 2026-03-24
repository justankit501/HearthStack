const mongoose = require("mongoose");
const Schema = mongoose.Schema;

let passportLocalMongoose = require("passport-local-mongoose");

// Fix for "object instead of function" issue
if (typeof passportLocalMongoose !== "function") {
    passportLocalMongoose = passportLocalMongoose.default;
}

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
});

// Apply plugin
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
