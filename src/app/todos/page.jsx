
const todospage = async() => {
    const data = await fetch('https://jsonplaceholder.typicode.com/todos');
    const posts = await data.json();
    return (
        <div>
            {
                posts.map(post=> <div key={post.id}>
                    <h1>User userId : {post.userId}</h1>
                    <h1>User Title : {post.title}</h1>
                </div>)
            }
        </div>
    );
};

export default todospage;