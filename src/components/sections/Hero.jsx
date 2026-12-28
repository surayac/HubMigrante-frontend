import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import StepsPreview from './StepsPreview';
import StartDoors from './StartDoors';
import barcelonaImg from '../../assets/img/image1.png';
import airplaneImg from '../../assets/img/image2.png';
import sagradaFamiliaImg from '../../assets/img/image3.png';

const photos = [
  { src: barcelonaImg, alt: "View of Barcelona from the mountain" },
  { src: airplaneImg, alt: "View from the airplane window" },
  { src: sagradaFamiliaImg, alt: "Sagrada Familia by night" },
];

export default function Hero() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const handleStart = () => {
    navigate(token ? '/simulation' : '/register');
  };

  return (
    <section
      className="w-full min-h-screen pt-[90px] pb-24 px-6 md:px-16 flex items-center"
      aria-labelledby="hero-heading"
    >
      <div className="w-full max-w-6xl mx-auto grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14 items-center">

        <div className="flex flex-col gap-5">
          <h1
            id="hero-heading"
            className="font-extrabold text-4xl md:text-5xl leading-tight tracking-tight"
          >
            Bureaucracy is easier with a{" "}
            <span className="bg-sand/60 px-2">helping hand.</span>
          </h1>

          <p className="text-lg leading-relaxed text-muted max-w-xl">
            Moving to Spain means forms, appointments and offices. HubMigrante keeps
            your steps and papers in order, so you can do one small thing at a time.
          </p>

          <div className="mt-2">
            <button
              onClick={handleStart}
              className="bg-brand text-white font-bold text-lg px-7 py-3.5 rounded-lg
                         hover:bg-brand-dark transition-colors cursor-pointer
                         focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-soft"
            >
              Start my plan
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            {photos.map((photo) => (
              <img
                key={photo.alt}
                src={photo.src}
                alt={photo.alt}
                className="w-full h-28 md:h-36 object-cover rounded-lg"
              />
            ))}
          </div>

          <StepsPreview />
        </div>

        <div className="lg:col-span-2">
          <StartDoors onStart={handleStart} />
        </div>

      </div>
    </section>
  );
}
