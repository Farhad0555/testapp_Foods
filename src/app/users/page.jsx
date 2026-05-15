import Link from "next/link";


const userspage = async () => {

    const data = await fetch('https://jsonplaceholder.typicode.com/users');
    const posts = await data.json();
    console.log(posts);
    return (
        <div className="grid grid-cols-3 gap-1">
            {
                posts.map(post => <div key={post.id} >
                    <div className="card card-border bg-base-100">
                        <div className="card-body">
                            <h2 className="card-title">{post.name}</h2>
                            <p> Username : {post.username}</p>
                            <p> Email : {post.email}</p>
                            <div className="card-actions justify-center">
                                <Link href={`/users/${post.id}`}>
                                    <button className="btn btn-primary">Show Detail</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>)
            }
        </div>
    );
};

export default userspage;