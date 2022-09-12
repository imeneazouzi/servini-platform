import "./contact.css"
import im from './im.jpg'
const Contact=()=>{



  return (
    <div className='bg-white shadow-1 p-5 rounded-lg  w-full max-w-[352px] mx-auto cursor-pointer hover:shadow-2xl transition'>
      <img className='mb-8' src={im} alt='' />
      <div className='mb-4 flex gap-x-2 text-sm'>
        <div className='bg-green-500 rounded-full text-white px-3 inline-block'>
          cat
        </div>
        <div className='bg-[#4D6876] rounded-full text-white px-3 inline-block'>
          tunisa
        </div>
      </div>
      
      <div className='flex items-center text-gray-600 gap-1'>
      <div className='w-10 h-10 p-1 border border-gray-300 rounded-full'>
              <img src={im}></img>
            </div>
            <div>
              <div className='text-[#808080] '>houssem</div>
              
            </div>
      </div>



      <div className='text-lg font-semibold max-w-[260px]'>imen</div>
      <div className='flex gap-x-4 my-4'>
        <div className='flex items-center text-gray-600 gap-1'>
        
          <div className='text-[20px] rounded-full'>
           
          </div>
          <div className='text-base'>imennnnn</div>
        </div>
        
      </div>
      <div className='text-lg font-semibold text-[#48bb78] mb-4'> 
       <span className='text-[#808080] '>starting at</span> eazeaze
      </div>
    </div>
  );
};

export default Contact;