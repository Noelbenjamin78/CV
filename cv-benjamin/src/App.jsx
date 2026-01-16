import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Code, Database, Layout, Users } from 'lucide-react';

const CV = () => {
  // Données extraites de ton CV
  const personalInfo = {
    name: "Benjamin NOEL",
    title: "Concepteur Développeur d'Application ",
    location: "Mittainville, 78125",
    phone: "06 50 44 79 18",
    email: "noel.benjamin78@gmail.com",
    github: "github.com/ton-pseudo", // À modifier
    linkedin: "linkedin.com/in/ton-profil", // À modifier
  };

  const skills = [
    { name: "React / HTML5", icon: <Layout size={18} /> },
    { name: "Node.js / Express", icon: <Database size={18} /> },
    { name: "TailwindCSS", icon: <Code size={18} /> },
    { name: "SQL / MySQL / Postgres", icon: <Database size={18} /> },
    { name: "MongoDB", icon: <Database size={18} /> },
    { name: "TypeScript", icon: <Code size={18} /> },
    { name: "Git / GitHub", icon: <Code size={18} /> },
    { name: "Docker", icon: <Code size={18} /> },
  ];

  const experiences = [
    {
      company: "ANTALZIC",
      role: "Concepteur développeur d'application",
      period: "Janv. 2024 - Présent",
      location: "Maurepas",
      description: "Développement Fullstack d'une application de karaoké et de vote.",
      tasks: [
        "Contribution au développement fonctionnel (React/Node).",
        "Réalisation de l'interface utilisateur (UI/UX) avec Tailwind.",
        "Gestion de la communication Backend/Frontend.",
        "Sécurisation des données utilisateurs.",
        "Déploiement complet de l'app de vote 'Le tremplin des voix'.",
        "Méthode Agile et coordination d'équipe."
      ]
    },
    {
      company: "FLUNCH",
      role: "Manager (Gestion d'un effectif de 30 collaborateurs)",
      period: "Janv. 2010 - Mai 2022",
      location: "Maurepas",
      description: "Management opérationnel et gestion de centre de profit.",
      tasks: [
        "Gestion RH (embauche, plannings, discipline).",
        "Gestion commerciale (stocks, commandes, offres).",
        "Pilotage de la performance et service client."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans py-10 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
        
        {/* HEADER */}
        <header className="bg-blue-600 text-white p-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold">{personalInfo.name}</h1>
              <h2 className="text-xl mt-2 text-blue-100">{personalInfo.title}</h2>
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-blue-100">
                <span className="flex items-center gap-1"><MapPin size={16} /> {personalInfo.location}</span>
                <span className="flex items-center gap-1"><Phone size={16} /> {personalInfo.phone}</span>
                <span className="flex items-center gap-1"><Mail size={16} /> {personalInfo.email}</span>
              </div>
            </div>
            {/* Si tu as une photo, tu peux l'ajouter ici avec une balise img */}
            <div className="mt-6 md:mt-0 flex gap-3">
               {/* Boutons d'action rapides */}
               <a href={`mailto:${personalInfo.email}`} className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">Contact</a>
            </div>
          </div>
        </header>

        <div className="grid md:grid-cols-3 gap-8 p-8">
          
          {/* COLONNE GAUCHE (Compétences & Infos) */}
          <aside className="md:col-span-1 space-y-8">
            
            {/* SKILLS */}
            <section>
              <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4 flex items-center gap-2">
                <Code className="text-blue-500" /> Compétences
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-100">
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>

            {/* FORMATION */}
            <section>
              <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4 flex items-center gap-2">
                <ExternalLink className="text-blue-500" /> Formation
              </h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-bold text-gray-900">Concepteur Développeur</p>
                  <p className="text-gray-500">O'CLOCK (Niveau 6)</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Développeur Web</p>
                  <p className="text-gray-500">WEBFORCE3 (Niveau 5)</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900">DEES Gestion</p>
                  <p className="text-gray-500">NBA (2010)</p>
                </div>
              </div>
            </section>

            {/* INTÉRÊTS */}
            <section>
              <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4">Centres d'intérêt</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Informatique, Impression 3D, Jeux Vidéo, Airsoft, Peinture de figurines, Football.
              </p>
            </section>
          </aside>

          {/* COLONNE DROITE (Expériences) */}
          <main className="md:col-span-2 space-y-8">
            <h3 className="text-2xl font-bold text-gray-800 border-b-2 border-blue-500 pb-2 mb-4 flex items-center gap-2">
              <Users className="text-blue-500" /> Expériences
            </h3>

            {experiences.map((exp, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{exp.role}</h4>
                    <p className="text-blue-600 font-semibold">{exp.company}</p>
                  </div>
                  <span className="text-xs font-mono bg-white px-2 py-1 rounded border text-gray-500">{exp.period}</span>
                </div>
                <p className="text-sm text-gray-500 mb-4 italic">{exp.description}</p>
                <ul className="space-y-2">
                  {exp.tasks.map((task, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </main>
        </div>

        {/* FOOTER */}
        <footer className="bg-gray-800 text-gray-400 p-6 text-center text-sm">
          <p>© {new Date().getFullYear()} Benjamin NOEL - Développé avec React & Tailwind</p>
          <div className="flex justify-center gap-4 mt-3">
             {/* Liens fictifs à remplacer par tes vrais liens */}
             <a href="#" className="hover:text-white transition"><Github size={20} /></a>
             <a href="#" className="hover:text-white transition"><Linkedin size={20} /></a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default CV;