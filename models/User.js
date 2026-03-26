import mongoose  from "mongoose"

const UserSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {
        type: String,
        required: [true, "Email is required field"],
        unique: true
    },
    verificationCode: String,
    isVerified: { type: Boolean, default: false },  
    password: {type: String, required: true}
}, {timestamps: true})

UserSchema.pre("findOneAndDelete", async function () {
    const filter = this.getFilter()
    const id = filter._id
    const Movie = mongoose.model("Movie")
    await Movie.deleteMany({ createdBy: id})
})

export const User = mongoose.model('User', UserSchema)
