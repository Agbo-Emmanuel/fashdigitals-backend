const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Blog title is required'],
        trim: true
    },
    content: {
        type: String,
        required: [true, 'Blog content is required']
    },
    author: {
        type: String,
        required: [true, 'Author name is required']
    },
    image: {
        url: {
            type: String,
            required: [true, 'Blog image URL is required']
        },
        public_id: {
            type: String,
            required: [true, 'Blog image public ID is required']
        }
    },
    category: {
        type: String,
        required: [true, 'Blog category is required']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const Blog = mongoose.model('Blog', blogSchema);
module.exports = Blog;
