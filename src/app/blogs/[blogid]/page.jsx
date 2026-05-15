    const blogs = [
        {
            "id": 1,
            "title": "Getting Started with React",
            "author": "John Doe",
            "category": "Web Development",
            "publishedDate": "2026-05-01",
            "tags": ["React", "JavaScript", "Frontend"],
            "content": "React is a popular JavaScript library used for building user interfaces.",
            "views": 1200,
            "isFeatured": true
        },
        {
            "id": 2,
            "title": "Understanding Node.js Basics",
            "author": "Sarah Khan",
            "category": "Backend Development",
            "publishedDate": "2026-04-28",
            "tags": ["Node.js", "Express", "API"],
            "content": "Node.js allows developers to run JavaScript on the server side.",
            "views": 980,
            "isFeatured": false
        },
        {
            "id": 3,
            "title": "MongoDB CRUD Operations",
            "author": "Alex Smith",
            "category": "Database",
            "publishedDate": "2026-04-25",
            "tags": ["MongoDB", "Database", "CRUD"],
            "content": "CRUD operations are the foundation of working with databases in MongoDB.",
            "views": 760,
            "isFeatured": true
        },
        {
            "id": 4,
            "title": "Tailwind CSS for Beginners",
            "author": "Emily Johnson",
            "category": "CSS Framework",
            "publishedDate": "2026-04-20",
            "tags": ["Tailwind CSS", "Design", "Frontend"],
            "content": "Tailwind CSS is a utility-first CSS framework for rapidly building modern UI designs.",
            "views": 1500,
            "isFeatured": false
        },
        {
            "id": 5,
            "title": "Introduction to REST APIs",
            "author": "Michael Lee",
            "category": "API Development",
            "publishedDate": "2026-04-18",
            "tags": ["REST API", "HTTP", "Backend"],
            "content": "REST APIs enable communication between frontend and backend applications.",
            "views": 1100,
            "isFeatured": true
        }
    ]

const blogidpage = async ({ params }) => {

    const { blogid } = await params;

    const blog = blogs.find(blog => blog.id === parseInt(blogid));
    
    console.log("Show me the id", blog);
    
    return (
        <div>
            <h1>Hi from blog id page {blogid}</h1>
            {blog && 
            <div className="text-3xl text-center">
                <h1>Title : {blog.title}</h1>
                <h1>PublishedDate : {blog.publishedDate}</h1>
                <h1>Content : {blog.content}</h1>
            </div>}
        </div>
    );
};

export default blogidpage;