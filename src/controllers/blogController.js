const Blog = require('../models/blogModel');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');

// Configure Cloudinary (assuming credentials are in .env)
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
});

// Admin: Create a new blog
exports.createBlog = async (req, res) => {
    try {
        const { title, content, author, category } = req.body;
        
        if (!req.file) {
            return res.status(400).json({ message: "Please upload an image" });
        }

        // Upload image to cloudinary
        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: "blogs"
        });

        // Remove file from local storage after upload
        fs.unlinkSync(req.file.path);

        const newBlog = new Blog({
            title,
            content,
            author,
            category,
            image: {
                url: result.secure_url,
                public_id: result.public_id
            }
        });

        await newBlog.save();
        res.status(201).json({ message: "Blog created successfully", blog: newBlog });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin: Update a blog
exports.updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, author, category } = req.body;
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        let imageData = blog.image;

        if (req.file) {
            // Delete old image from cloudinary
            await cloudinary.uploader.destroy(blog.image.public_id);

            // Upload new image
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "blogs"
            });
            fs.unlinkSync(req.file.path);

            imageData = {
                url: result.secure_url,
                public_id: result.public_id
            };
        }

        const updatedBlog = await Blog.findByIdAndUpdate(id, {
            title,
            content,
            author,
            category,
            image: imageData
        }, { new: true });

        res.status(200).json({ message: "Blog updated successfully", blog: updatedBlog });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin: Delete a blog
exports.deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        // Delete image from cloudinary
        await cloudinary.uploader.destroy(blog.image.public_id);

        await Blog.findByIdAndDelete(id);
        res.status(200).json({ message: "Blog deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Public: Get all blogs
exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).json({ count: blogs.length, blogs });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Public: Get a single blog
exports.getSingleBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        res.status(200).json({ blog });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
