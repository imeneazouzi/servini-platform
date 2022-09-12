import './article.css'
import img from './jardinage.jpg'
const Article=()=>{



    return(
        <div className='box1'>
            <img src={img} alt="" className='img1' />
           
            
            <div className='box2'>
                <button className='butt1'>Edite</button>
                <br />
                <button className='butt1'>Delete</button>
            </div>
            
            
        </div>
    );

}
export default Article;