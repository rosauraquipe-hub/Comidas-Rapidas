import { foodsData } from '../data/foods';
import './FoodCars.css';

function FoodCars() {
  return (
    <section id= "menu" className="
    p-px-40-20
    bg-red-800
    text-center ">
     
      <h2 className="mb-px-30 
      text-olive-50 
      text-5xl ">Menú de Especialidad</h2>
      
      <div className="
      grid 
      grid-cols-<number>-repeat-auto-fit-minmax-250px, 
      1fr  
      ">

        {foodsData.map((item) => (
          <div key={item.id} className="
          bg-[#eee3e3] 
          rounded-[10px] 
          p-[15px] 
          flex 
          flex-column">

            <div className="
            w-full
            h-full
            object-cover
            rounded-[8px]">
              <img className= "w-full h-full object-cover" src={item.img} alt={item.title} />
            </div>
            
            <div className="p-[25px]">
              <h3>{item.title}</h3>
              
              <p className="
              text-[1.3rem]
              leading-[1.4]
              mb-[15px] 
              text-left 
              min-h-[40px] 
              text-[#252525]">{item.description}</p>
              
              <p className="
              font-bold 
              text-[1.1rem] 
              mb-[15px] 
              text-black">${item.price}</p>
              
              <button className="
              bg-[#8b0000] 
              text-white 
              border-none 
              text-[18px] p-[15px] 
              rounded-[23px] 
              cursor-pointer 
              w-full 
              transition-colors 
              duration-300 
              hover:bg-[#a50000]"
                onClick={() => alert(`¡${item.title} añadido al carrito!`)}
              >
                Añadir al Carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FoodCars;