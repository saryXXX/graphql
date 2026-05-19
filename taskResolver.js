// taskResolver.js

let tasks = [
  {
    id: '1',
    title: 'Développement Front-end pour Site E-commerce',
    description:
      'Créer une interface utilisateur réactive en utilisant React et Redux pour un site e-commerce.',
    completed: false,
    duration: 15,
  },
  {
    id: '2',
    title: 'Développement Back-end pour Authentification Utilisateur',
    description:
      "Implémenter un système d'authentification et d'autorisation avec Node.js et Express.",
    completed: false,
    duration: 20,
  },
  {
    id: '3',
    title: 'Tests et Assurance Qualité pour Application Web',
    description:
      'Développer et exécuter des plans de test complets.',
    completed: false,
    duration: 10,
  },
];

const taskResolver = {

  Query: {

    task: (_, { id }) =>
      tasks.find((task) => task.id === id),

    tasks: () => tasks,
  },

  Mutation: {

    addTask: (_, { title, description, completed, duration }) => {

      const task = {
        id: String(tasks.length + 1),
        title,
        description,
        completed,
        duration,
      };

      tasks.push(task);

      return task;
    },

    completeTask: (_, { id }) => {

      const task = tasks.find((task) => task.id === id);

      if (task) {
        task.completed = true;
      }

      return task;
    },

    changeDescription: (_, { id, description }) => {

      const task = tasks.find((task) => task.id === id);

      if (task) {
        task.description = description;
      }

      return task;
    },

    deleteTask: (_, { id }) => {

      const taskIndex =
        tasks.findIndex((task) => task.id === id);

      if (taskIndex !== -1) {

        const deletedTask = tasks[taskIndex];

        tasks.splice(taskIndex, 1);

        return deletedTask;
      }

      return null;
    },
  },
};

module.exports = taskResolver;