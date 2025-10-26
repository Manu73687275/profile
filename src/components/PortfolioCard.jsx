import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import profilePic from "../assets/photo.jpeg";

const PortfolioCard = () => {
  const [open, setOpen] = useState({
    csg: false,
    codebrahma: false,
    ballu: false,
  });

  const toggleOpen = (company) => {
    setOpen((prev) => ({ ...prev, [company]: !prev[company] }));
  };

  const projects = [
    {
      id: 1,
      title: "Paytm-like digital wallet Application",
      year: 2024,
      description:
        "Developed a secure and user-friendly platform for peer-to-peer financial transactions using ReactJS, Tailwind CSS, NodeJS, ExpressJS, and MongoDB. The platform features a real-time transaction processing system, making financial interactions faster, smoother, and more reliable for users.",
      technologies: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
      links: { website: "#", source: "#" },
    },
    {
      id: 2,
      title: "FoodDelivery Application",
      year: 2024,
      description:
        "Built a full-stack food ordering and delivery platform using ReactJS, Bootstrap, NodeJS, ExpressJS, and MongoDB. The project features a responsive frontend for a smooth user experience and a robust backend to efficiently manage orders and deliveries.",
      technologies: ["React.js", "Tailwind CSS", "Node.js", "MongoDB"],
      links: { website: "#", source: "#" },
    },
    {
      id: 3,
      title: "Discussion Room Booking System",
      year: 2025,
      description:
        "Developed a booking system that lets users reserve discussion rooms while ensuring availability by checking for existing bookings. Users can select employees for the meeting, and the system prevents booking if any selected employee is already scheduled at the same time. Once a booking is confirmed, all participants receive an email notification with the meeting details and schedule.",
      technologies: ["React.js", "ASP.NET web api", "SQL"],
      links: { website: "#", source: "#" },
    },
  ];

  return (
    <div className="min-h-screen bg-red-50 overflow-x-hidden">
      <div className="max-w-3xl w-full mx-auto py-10 text-gray-800 box-border overflow-x-hidden">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-center md:text-left">
              Hi, I'm <span className="text-black">MANU G M</span> 👋
            </h1>
          </div>
          <div className="mt-6 md:mt-0 shrink-0">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-semibold text-gray-700 shadow overflow-hidden">
              <img
                className="w-full h-full object-cover rounded-full max-w-full"
                src={profilePic}
                alt="Profile"
              />
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-2 text-center md:text-left">
            About
          </h2>
          <p className="text-gray-700 px-1 leading-relaxed text-center md:text-left">
            I’m a Full-Stack Developer with expertise in building scalable web applications using ASP.NET MVC, ASP.NET Web API, and Spring Boot microservices. I create responsive and interactive frontends with React.js, Next.js, Tailwind CSS, and Bootstrap and robust database solutions like MySQL, PostgreSQL, and MongoDB.
          </p>
        </div>

        {/* Work Experience */}
        <div>
          <h2 className="text-xl font-bold mb-4 text-center md:text-left">
            Work Experience
          </h2>
          <div className="space-y-6">
            {[
              {
                key: "csg",
                initials: "C",
                company: "Centre For Smart Governance",
                role: "Junior Software Engineer",
                duration: "Sep 2024 – Present",
                description:
                  "Designed and implemented scalable applications using the MVC architecture, ensuring clean code structure, maintainability, and performance. I built responsive, user-friendly interfaces with React.js, and Bootstrap, integrating dynamic interactivity through jQuery. On the backend, I developed secure and optimized RESTful APIs using ASP.NET Web API and managed SQL databases to enhance data performance and reliability. Additionally, I contributed to the KMDS project under the UPYOG framework, leveraging Spring Boot, Java/J2EE, Kafka, and PostgreSQL to develop microservices, adhering to RESTful best practices and using Git for efficient version control and team collaboration.",
              },
              {
                key: "codebrahma",
                initials: "C",
                company: "Codebrahma Tech Solutions",
                role: "Software Developer Intern",
                duration: "Apr 2024 – Aug 2024",
                description:
                  "Designed and optimized responsive layouts using Tailwind CSS and integrated interactive logic to enhance functionality and user engagement. Leveraged a modern tech stack including Next.js, Tailwind CSS, MongoDB, and Node.js to deliver a high-performing, scalable, and efficient platform.",
              },
              {
                key: "ballu",
                initials: "B",
                company: "Ballu.ai",
                role: "Software Developer Intern",
                duration: "Oct 2023 – Mar 2024",
                description:
                  "Played a key role in improving a STEM-based learning platform by building interactive features with React.js and connecting them to powerful APIs for a smoother user experience. I also worked on the backend to add new features, making the system easier to manage and about 25% more efficient. Using technologies like React.js, Chakra UI, Express.js, Node.js, and MongoDB, I helped create a fast, reliable, and user-focused platform.",
              },
            ].map((exp) => (
              <div
                key={exp.key}
                className="flex flex-col sm:flex-row sm:items-start sm:justify-between w-full overflow-x-hidden"
              >
                <div className="flex items-start space-x-4 w-full">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 font-semibold shrink-0">
                    {exp.initials}
                  </div>
                  <div className="w-full">
                    <div
                      className="flex justify-between items-center cursor-pointer"
                      onClick={() => toggleOpen(exp.key)}
                    >
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {exp.company}
                        </h3>
                        <p className="text-sm text-gray-600">{exp.role}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm text-gray-500">{exp.duration}</p>
                        <ChevronDown
                          className={`w-5 h-5 text-gray-600 transform transition-transform duration-300 ${
                            open[exp.key] ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </div>

                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden ${
                        open[exp.key]
                          ? "max-h-[600px] opacity-100 mt-2"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4 text-center md:text-left">
            Education
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between w-full px-1.5">
            <div className="flex items-start space-x-4 w-full">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 font-semibold shrink-0">
                NIE
              </div>
              <div className="w-full">
                <h3 className="font-semibold text-gray-900">
                  National Institute of Engineering MYSURU
                </h3>
                <p className="text-sm text-gray-600">
                  Bachelor of Engineering in Information Science and Technology
                </p>
                <p className="text-sm text-gray-500">2023 – 2024</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4 text-center md:text-left">Skills</h2>
          <div className="flex flex-wrap px-1.5 gap-2 max-w-full">
            {[
              "C++",
              "C#",
              "Java",
              "Spring-Boot",
              "ASP.NET Web API",
              "ASP.NET MVC",
              "React",
              "Tailwind CSS",
              "Next.js",
              "Node.js",
              "SQL",
              "TypeScript",
              "PostgreSQL",
              "MongoDB",
              "MySQL",
            ].map((skill) => (
              <span
                key={skill}
                className="text-center px-3 py-1 rounded-lg text-white bg-black text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Projects */}
        <main className="">
          <section className="py-16 px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-4xl mx-auto">
              <span className="bg-foreground text-background px-4 py-2 rounded-full text-2xl font-bold inline-block mb-2">
                My Projects
              </span>
              <h1 className="text-xl sm:text-4xl font-bold mb-6 text-foreground">
                Check out my latest work
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.
              </p>
            </div>
          </section>

          <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-full overflow-x-hidden">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-full overflow-x-hidden">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default PortfolioCard;
