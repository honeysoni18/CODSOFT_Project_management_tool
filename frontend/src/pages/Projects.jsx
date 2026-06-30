import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import ProjectCard from "../components/projects/ProjectCard";
import CreateProjectModal from "../components/projects/CreateProjectModal";
import SearchBar from "../components/common/SearchBar";

const Projects = () => {
  const [search, setSearch] = useState("");

  const [projects, setProjects] = useState([]);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await getProjects();

      setProjects(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Projects</h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
        >
          + New Project
        </button>

        <div className="my-6">
          <input
            type="text"
            placeholder="Search Projects..."
            className="border p-3 rounded-lg w-96"
          />
        </div>
      </div>
      {/* <hr></hr>

      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} /> */}

      <div className="grid grid-cols-3 gap-6">
        {
          projects

            .filter((project) =>
              project.title

                .toLowerCase()

                .includes(search.toLowerCase()),
            )

            .map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                refreshProjects={loadProjects}
              />
            ))

          //       projects.map(project=>(

          //       <ProjectCard

          //       key={project._id}

          //       project={project}

          //       refreshProjects={loadProjects}

          //   />

          //         ))
        }
      </div>

      {showModal && (
        <CreateProjectModal
          closeModal={() => setShowModal(false)}
          refreshProjects={loadProjects}
        />
      )}
    </div>
  );
};

export default Projects;
