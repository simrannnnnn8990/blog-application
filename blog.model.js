import mongoose from "mongoose";
const blogSchema=new mongoose.Schema({
    title: { type: String, required: true },
    image: { type: String },
    category: { type: String, required: true },
    discription: { type: String, required: true }, 
    author:{
        id:{
            type: mongoose.Schema.Types.ObjectId, ref:"User"
        },
        name:{
        type:String,
        required: true
        },
        image:{
            type:String,
        }
    },

},
{
    timestamps:true
}
);

const Blog= mongoose.model("blog", blogSchema);
export default Blog;


