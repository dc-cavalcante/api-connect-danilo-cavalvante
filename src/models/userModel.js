const { v4: uuidv4 } = require('uuid');

// Persistência simulada em memória
let usersCollection = [
  {
    id: 'e4a2c1b0-9f12-4a3b-8b1a-123456789abc',
    nome: 'Ana Silva',
    email: 'ana.silva@email.com'
  },
  {
    id: 'f5b3d2c1-0a23-5b4c-9c2b-234567890def',
    nome: 'Carlos Eduardo',
    email: 'carlos.eduardo@email.com'
  }
];

const userModel = {
  findAll: () => {
    return usersCollection;
  },

  findById: (id) => {
    return usersCollection.find(user => user.id === id);
  },

  create: ({ nome, email }) => {
    const newUser = {
      id: uuidv4(),
      nome,
      email
    };
    usersCollection.push(newUser);
    return newUser;
  },

  update: (id, { nome, email }) => {
    const index = usersCollection.findIndex(user => user.id === id);
    if (index === -1) return null;

    usersCollection[index] = {
      ...usersCollection[index],
      nome: nome || usersCollection[index].nome,
      email: email || usersCollection[index].email
    };

    return usersCollection[index];
  },

  delete: (id) => {
    const index = usersCollection.findIndex(user => user.id === id);
    if (index === -1) return false;

    usersCollection.splice(index, 1);
    return true;
  }
};

module.exports = userModel;