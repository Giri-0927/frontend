
import "./style.css"

const Image = () => {
  return (
    <div>
        <img className="img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc7wyb5waXZf-LnxlYOqajAQ42vyC07isV4TgwWa_zeA&s=10"alt="Photo"/>
        <div className="content">
           <div className="text">
              <h1>Let's Bomb</h1>
           </div>
          <div className="button">
            <button className="btn">Click to launch</button>
          
        </div>
        </div>
         <div className="image">
            <img className="extraimage" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTq3MPKMKn8Gw-uCvZtwqWZu9xptQ8Je5Rf-DQb2OdA&s=10"/>
           </div>
    </div>
  )
}

export default Image