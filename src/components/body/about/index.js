import React, { useContext, useEffect } from "react";
import "./about.css";
import Dog from "../../dog";
import img from "../../../assets/img/Olá - Relaxing.png";
import { ThemeContext, LangContext } from "../../../contexts/theme";
import References from "../../common/references";
import Blob from "../../common/blob/index";

function About() {
  const [isDark] = useContext(ThemeContext);
  const [es] = useContext(LangContext);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about">
      <div className={isDark ? "triangle" : "triangleLight"}>
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M1200 0L0 0 892.25 114.72 1200 0z"
            className={isDark ? "shape-fill" : "shape-fillLight"}
          ></path>
        </svg>
      </div>
      <div className="about-top">
        <div className="about-info">
          <span>{es ? "Hola, soy" : "Hi, I am"}</span>
          <h1 className={isDark ? "info-name" : "info-nameLight"}>
            Sergio Omar Sánchez
          </h1>
          <h2 className={isDark ? "fullDiv" : "fullDivLight"}>
            {es
              ? "Administrador Salesforce | IA y Automatización..."
              : "Salesforce Administrator | AI & Automation..."}
          </h2>
          <div className="about-imgDiv">
            <Blob />
            <img
              className={isDark ? "about-img" : "about-imgLight"}
              src={img}
              width={350}
              height={280}
              alt="img of a man holding a notebook, representing myself"
            />
          </div>
        </div>
        <div className="div-for-mobile">
          <div className="about-text">
            <h2>{es ? "Sobre mí" : "About me..."}</h2>

            {es ? (
              <>
                <p>
                  Administrador Salesforce con experiencia práctica en Sales
                  Cloud, Service Cloud, Flow Builder y Agentforce.
                </p>
                <p>
                  Combino conocimientos de Salesforce con experiencia en
                  desarrollo de software y operaciones de negocio para diseñar
                  soluciones, automatizar procesos y mejorar la experiencia del
                  cliente.
                </p>
              </>
            ) : (
              <>
                <p>
                  Salesforce Administrator with hands-on experience in Sales
                  Cloud, Service Cloud, Flow Builder and Agentforce.
                </p>
                <p>
                  I combine Salesforce expertise with a background in software
                  development and business operations to design practical
                  solutions, automate processes and improve customer
                  experiences.
                </p>
              </>
            )}
          </div>
          <div className="about-photo">
            <Dog />
          </div>
        </div>
        <div className="reference">
          <References />
        </div>
      </div>
    </div>
  );
}

export default About;
