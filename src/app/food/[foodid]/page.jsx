import Image from "next/image";
import Link from "next/link";


const page = async ({ params }) => {
    const { foodid } = await params;
    const data = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodid}`);
    const res = await data.json();
    const food = res.data;
    console.log(food);
    return (
        <div className="text-3xl text-black-400 border-2 border-amber-400 text-center m-5 p-5">
            <div>
                <h1>Food Detail</h1>
                <figure className="flex justify-center">
                    {food?.image_link && (
                        <Image
                            src={food.image_link}
                            alt="foods"
                            height={400}
                            width={400}

                        />
                    )}
                </figure>
                <p>Name: {food?.id}</p>
                <p>Name: {food?.dish_name}</p>
                <p>Category: {food?.category}</p>
                <Link href={"/"}>
                    <button className="btn btn-success m-2">Back to Home page </button>
                </Link>
                <button className="btn btn-info m-2">Purchase Now</button>
            </div>
        </div>
    );
};

export default page;