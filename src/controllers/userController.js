const userModel = require('../models/userModel');

const userController = {
  // POST /api/users - Cadastra usuário com validações
  createUser: (req, res) => {
    const { nome, email } = req.body;

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Requisição inválida. O corpo (body) da requisição não pode estar vazio.',
        erro: 'BAD_REQUEST_EMPTY_BODY',
        dados: null
      });
    }

    const errosValidacao = [];

    if (!nome || typeof nome !== 'string' || nome.trim().length === 0) {
      errosValidacao.push('O campo "nome" é obrigatório e deve ser um texto válido.');
    } else if (nome.trim().length < 3) {
      errosValidacao.push('O campo "nome" deve conter no mínimo 3 caracteres.');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || email.trim().length === 0) {
      errosValidacao.push('O campo "email" é obrigatório.');
    } else if (!emailRegex.test(email.trim())) {
      errosValidacao.push('O campo "email" deve conter um formato de e-mail válido (ex: usuario@dominio.com).');
    }

    if (errosValidacao.length > 0) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Falha na validação dos dados enviados.',
        erro: errosValidacao,
        dados: null
      });
    }

    const novoNome = nome.trim();
    const novoEmail = email.trim().toLowerCase();

    const usuarioExistente = userModel.findAll().find(u => u.email === novoEmail);
    if (usuarioExistente) {
      return res.status(409).json({
        sucesso: false,
        mensagem: 'O e-mail informado já está cadastrado no sistema.',
        erro: 'CONFLICT_EMAIL_ALREADY_EXISTS',
        dados: null
      });
    }

    const newUser = userModel.create({ nome: novoNome, email: novoEmail });

    return res.status(201).json({
      sucesso: true,
      mensagem: 'Usuário cadastrado com sucesso!',
      erro: null,
      dados: newUser
    });
  },

  // GET /api/users - Lista todos os usuários
  getAllUsers: (req, res) => {
    const users = userModel.findAll();

    return res.status(200).json({
      sucesso: true,
      total: users.length,
      dados: users
    });
  },

  // GET /api/users/:id - Busca usuário por ID
  getUserById: (req, res) => {
    const { id } = req.params;
    const user = userModel.findById(id);

    if (!user) {
      return res.status(404).json({
        sucesso: false,
        mensagem: `Usuário com o ID '${id}' não foi encontrado.`,
        erro: 'NOT_FOUND',
        dados: null
      });
    }

    return res.status(200).json({
      sucesso: true,
      dados: user
    });
  },

  // PUT /api/users/:id - Atualiza usuário
  updateUser: (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body;

    if (!nome && !email) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'É necessário fornecer ao menos "nome" ou "email" para atualizar.',
        erro: 'BAD_REQUEST_NO_FIELDS',
        dados: null
      });
    }

    const updatedUser = userModel.update(id, { nome, email });

    if (!updatedUser) {
      return res.status(404).json({
        sucesso: false,
        mensagem: `Não foi possível atualizar. Usuário com ID '${id}' não encontrado.`,
        erro: 'NOT_FOUND',
        dados: null
      });
    }

    return res.status(200).json({
      sucesso: true,
      mensagem: 'Usuário atualizado com sucesso!',
      dados: updatedUser
    });
  },

  // DELETE /api/users/:id - Remove usuário
  deleteUser: (req, res) => {
    const { id } = req.params;
    const isDeleted = userModel.delete(id);

    if (!isDeleted) {
      return res.status(404).json({
        sucesso: false,
        mensagem: `Não foi possível remover. Usuário com ID '${id}' não encontrado.`,
        erro: 'NOT_FOUND',
        dados: null
      });
    }

    return res.status(200).json({
      sucesso: true,
      mensagem: `Usuário com ID '${id}' foi removido com sucesso.`
    });
  }
};

module.exports = userController;