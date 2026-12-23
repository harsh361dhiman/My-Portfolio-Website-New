import React from 'react'
import { projectData } from '../assets/asstes'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

const Work = () => {
  return (
    <div id="work" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-700 mb-6">
            Featured <span className="text-teal-600">Projects</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto text-slate-600">
            Cutting-edge web applications built with modern technologies.
          </p>
        </div>

        {/* All 4 Cards in One Row on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectData.map((project, index) => (
            <div
              key={index}
              className="group flex flex-col rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-200 hover:-translate-y-1 duration-300 bg-white"
            >
              {/* Project Image (Proper 16:9 Ratio so no extra white gap) */}
              <div className="relative aspect-video overflow-hidden bg-slate-100 border-b border-gray-100">
                <img
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                  src={project.image}
                  alt={project.title}
                />
              </div>

              {/* Project Details */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-slate-800 mb-2">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-grow line-clamp-4">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((item, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Live Demo & GitHub Buttons */}
                {(project.liveLink || project.githubLink) && (
                  <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 py-2 rounded-lg transition"
                      >
                        Live <FaExternalLinkAlt className="text-[10px]" />
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:border-slate-700 py-2 rounded-lg transition"
                      >
                        Code <FaGithub className="text-xs" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Work
