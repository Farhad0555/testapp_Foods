import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Foods = ({food}) => {
    const {id,dish_name,category}=food;
    return (
        <div>
            <div className="card card-border bg-base-100 w-96">
  <div className="card-body">
     <figure className="flex justify-center">
                        {food?.image_link && (
                            <Image
                                src={food.image_link}
                                alt="foods"
                                height={100}
                                width={100}
                            
                            />
                        )}
                    </figure>
    <h2 className="card-title">{dish_name} </h2>
    <p>ID : {id}</p>
    <p>Category :{category}</p>
    <div className="card-actions justify-center">
        <Link href={`/food/${id}`}>
              <button className="btn btn-success">Select Now</button>

        </Link>
    </div>
  </div>
</div>
        </div>
    );
};

export default Foods;