import {useState} from 'react'


function Card({country,handleClick,handleReset}){

    const [clicked,setClicked] = useState(false);

    const click = (e)=>{
        if(clicked== false){
            setClicked(true);
            handleClick(e);
        }else{
            handleReset(e);
            setClicked(false);
        }
    }

    return(
        <>
             <div 
            className={`
                cursor-pointer p-4 rounded-xl shadow-lg 
                transition-all duration-300 transform 
                hover:scale-[1.03] hover:shadow-2xl bg-white
                flex flex-col items-center justify-between min-h-40
                ${clicked ? 'border-4 border-blue-600 ring-4 ring-blue-300 scale-[0.98]' : 'border-4 border-gray-200'}
            `} 
            onClick={click}
        >
                <img src={country.flag.trim()} alt="No image"className="w-full max-h-24 object-contain mb-2 rounded-lg"/>
                <h2 className="text-lg font-bold text-gray-800 mt-auto text-center">{country.name}</h2>
            </div>
            
        </>
    )

}


export default Card;