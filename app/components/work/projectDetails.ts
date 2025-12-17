import {
    SiPhp ,
    SiFramer,
    SiGithub, SiNeovim,
    SiNextdotjs,
    SiReact,
    SiRust,
    SiTailwindcss,
    SiTypescript,
    SiWebgl,
    SiZig,
    SiRedux,
    SiVite,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiVercel,
    SiRender,
    SiMysql,
    SiLaravel,
    SiBootstrap,
    

} from "react-icons/si";
import {IconType} from "react-icons";

export type ProjectProps = {
  id: number;
  name: string;
  description: string;
  technologies: IconType[];
  techNames: string[];
  techLinks: string[];
  github: string;
  demo: string;
  image: string;
  available: boolean;
};

export const projects = [
    {
        id: 0,
        name: "FullStack E-Commerce App",
        description:
            "A modern, full-stack e-commerce platform built during my internship at CodeAlpha, simulates a real-world online store with user authentication, product management and order processing.",
        technologies: [SiReact, SiTailwindcss, SiNodedotjs, SiMongodb],
        techNames: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
        techLinks: ["https://reactjs.org/", "https://tailwindcss.com/", "https://nodejs.org/", "https://www.mongodb.com/"],
        github: "https://github.com/riabi1/CodeAlpha_EcommerceStore",
        demo: "https://code-alpha-ecommerce-store-4e7m-git-main-riabi01s-projects.vercel.app/",
        image: "/projects/ecom.png",
        available: true,
    },
    {
        id: 1,
        name: "LMS - Laravel",
        description:
            "Developed an virtual mall by using Three.js and Typescript..",
        technologies: [SiLaravel, SiMysql , SiBootstrap ],
        techNames: ["Laravel" , "MySQL" , "Bootstrap" ],
        techLinks: ["https://laravel.com/" , "https://www.mysql.com/" , "https://getbootstrap.com/" ],
        github: "https://github.com/riabi1/laravel11-lms",
        demo: "https://lms11.great-site.net/",
        image: "/projects/lms.png",
        available: true,
    }
];
