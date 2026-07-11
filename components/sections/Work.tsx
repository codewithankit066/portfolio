"use client";

import { useState } from "react";
import Section from "../layout/Section";
import ProjectPreview from "../ui/ProjectPreview";
import Modal from "../ui/Modal";
import { useCursor } from "../context/CursorProvider";

const projects = [
  {
    number: "01",
    title: "AI CHATBOT",
    year: "2025",
    image: "/posters/poster1.jpg",
    description:
      "A conversational AI interface built with modern frontend technologies.",
  },
  {
    number: "02",
    title: "PORTFOLIO",
    year: "2025",
    image: "/posters/poster2.jpg",
    description:
      "An experimental editorial portfolio exploring interaction and typography.",
  },
  {
    number: "03",
    title: "POSTER COLLECTION",
    year: "2025",
    image: "/posters/poster3.jpg",
    description:
      "A collection of brutalist and editorial poster explorations.",
  },
];

export default function Work() {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  const [image, setImage] = useState("");
  const [visible, setVisible] = useState(false);

  const [selectedProject, setSelectedProject] =
    useState<(typeof projects)[0] | null>(null);

  const { setText } = useCursor();

  return (
    <>
      <ProjectPreview
        x={mouse.x + 20}
        y={mouse.y + 20}
        image={image}
        visible={visible}
      />

      <Modal
        open={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ""}
        description={selectedProject?.description || ""}
      />

      <Section id="work" number="03" title="Selected Work">
        {projects.map((project) => (
          <div
            key={project.number}
            onMouseMove={(e) => {
              setMouse({
                x: e.clientX,
                y: e.clientY,
              });
            }}
            onMouseEnter={() => {
              setImage(project.image);
              setVisible(true);
              setText("VIEW");
            }}
            onMouseLeave={() => {
              setVisible(false);
              setText("");
            }}
            onClick={() => setSelectedProject(project)}
            className="
              cursor-pointer
              border-t-2
              border-black
              py-6
              transition-all
              duration-300
              hover:pl-4
              sm:py-8
              sm:hover:pl-6
            "
          >
            <div
              className="
                flex
                flex-col
                gap-3
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
            >
              <span className="text-xs tracking-[3px] sm:text-sm">
                {project.number}
              </span>

              <h3
                className="
                  text-3xl
                  font-black
                  uppercase
                  leading-none
                  sm:text-5xl
                "
              >
                {project.title}
              </h3>

              <span className="text-xs tracking-[3px] sm:text-sm">
                {project.year}
              </span>
            </div>
          </div>
        ))}
      </Section>
    </>
  );
}