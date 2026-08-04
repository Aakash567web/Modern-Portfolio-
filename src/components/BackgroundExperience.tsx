import scene1 from "../assets/background-scenes/scene1.png";
import scene2 from "../assets/background-scenes/scene2.png";
import scene3 from "../assets/background-scenes/scene3.png";
import scene4 from "../assets/background-scenes/scene4.png";

const scenes = [scene1, scene2, scene3, scene4];

const BackgroundExperience = () => {
  return (
    <div className="background-experience" aria-hidden="true">
      {scenes.map((scene) => (
        <section
          key={scene}
          className="background-scene"
          style={{ backgroundImage: `url(${scene})` }}
        />
      ))}

      <style>{`
        .background-experience {
          width: 100%;
          position: relative;
          z-index: 0;
        }

        .background-scene {
          width: 100%;
          height: 100vh;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          display: block;
        }
      `}</style>
    </div>
  );
};

export default BackgroundExperience;
