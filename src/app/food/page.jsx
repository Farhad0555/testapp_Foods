import Foods from "@/Component/Foods/Foods";

const foodpage = async () => {
    const data = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/foods");
    const response = await data.json();
    const foodsData = response.data;
    return (
        <div>
            <h1>This is from food page </h1>
            <div className="grid grid-cols-3 gap-2">
                {
                   foodsData.map(food=> <Foods key={food.id} food={food}> </Foods> ) 
                }
            </div>
        </div>
    );
};

export default foodpage;