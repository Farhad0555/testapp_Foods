

const userindividualpage = async ({ params }) => {
    const { userid } = await params;

    const data = await fetch(`https://jsonplaceholder.typicode.com/users/${userid}`);
    const post = await data.json();
    return (
        <div>            
            <div className="card bg-base-100 text-4xl text-center shadow-sm">
                <div className="card-body">
                    <p>Id :{post.id}</p>
                    <p> Name :{post.name}</p>
                    <p>username :{post.username}</p>
                    <p>Email :{post.email}</p>
                    <div className="card-actions justify-center">
                        <button className="btn btn-primary">Buy Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default userindividualpage;