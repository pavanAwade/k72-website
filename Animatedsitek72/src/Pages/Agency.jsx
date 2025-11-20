// import React from "react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Agency = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const imageArray = [
    "https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg",
    "https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg",
  ];

  

    
  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        // markers: true,
        start: "top 28%",
        end: "top -100%",
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        scrub: 1, // smooth scrubbing with 1s easing
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length);
          } else {
            imageIndex = imageArray.length - 1;
          }
          imageRef.current.src = imageArray[imageIndex];
        },
      },
    });
  });


  // SECTION 3

  // Create array refs
  const containerRefs = useRef([]);
  const bgRefs = useRef([]);
  const imgRefs = useRef([]);

  // Function to assign refs dynamically
  const setRefs = (refArray, index) => (el) => {
    refArray.current[index] = el;
  };

  useGSAP(() => {
    containerRefs.current.forEach((container, i) => {
      if (!container) return;

      const tl = gsap.timeline({ paused: true });

      tl.fromTo(
        bgRefs.current[i],
        { y: "-100%" },
        { y: "0%", duration: 0.5, ease: "power3.out" }
      ).to(
        imgRefs.current[i],
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
        "-=0.2"
      );

      container.addEventListener("mouseenter", () => tl.play());
      container.addEventListener("mouseleave", () => tl.reverse());
    });
  }, []);

  // Data for each row
  const sectionData = [
    {
      left: "Conseillère",
      right: "Directeur principal",
      img: "https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg",
    },
    {
      left: "Designer",
      right: "Chef de projet",
      img: "https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg",
    },
    {
      left: "Stratège",
      right: "Directeur artistique",
      img: "https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg",
    },
    {
      left: "Développeur",
      right: "Responsable technique",
      img: "https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg",
    },
  ];

  return (
    <div>
      <div className="section1  py-1 relative">
        <div
          ref={imageDivRef}
          className="absolute overflow-hidden lg:h-[20vw] h-[30vw] lg:rounded-3xl rounded-xl lg:w-[15vw] w-[25vw] lg:top-60 -top-0 lg:left-[30vw] left-[30vw] "
        >
          <img
            ref={imageRef}
            className="h-full object-cover w-full"
            src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
            alt=""
          />
        </div>
        <div className="relative font-[font2]">
          <div className="lg:mt-[55vh] mt-[30vh]">
            <h1 className="agencyherotext text-[20vw] text-center uppercase leading-[18vw]">
              Soixan7e Douze
            </h1>
          </div>
          <div className="lg:pl-[40%] lg:mt-20 mt-4 p-3">
            <p className="lg:text-4xl font-semibold text-xl leading-tight align-right">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              Notre curiosité nourrit notre créativité. On reste humbles et on
              dit non aux gros egos, même le vôtre. Une marque est vivante. Elle
              a des valeurs, une personnalité, une histoire. Si on oublie ça, on
              peut faire de bons chiffres à court terme, mais on la tue à long
              terme. C’est pour ça qu’on s’engage à donner de la perspective,
              pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>
      <div className="section2 h-[50vh] ml-20 mt-20 mb-40 font-[font2] mr-20">
        <div className="flex items-start justify-start">
          <div className="mr-[21.6rem]">
            <p className="text-xl">Expertise</p>
          </div>
          <div className="text-xl">
            <p>Stratégie</p>
            <p>Publicité</p>
            <p>Branding</p>
            <p>Design </p>
            <p>Contenu</p>
          </div>
        </div>
        <div className="flex items-start justify-start mt-20 gap-36 text-xl">
          <div>
            <p>
              Nos projets_ naissent dans l’humilité, grandissent dans la
              curiosité et vivent grâce à la créativité sous toutes ses formes.
            </p>
          </div>
          <div>
            <p>
              Notre création_ bouillonne dans un environnement où le talent a le
              goût d’exploser. Où on se sent libre d’être la meilleure version
              de soi-même.
            </p>
          </div>
          <div>
            <p>
              Notre culture_ c’est l’ouverture aux autres. Point. Tout
              l’équipage participe à bâtir une agence dont on est fiers.
            </p>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Agency;
