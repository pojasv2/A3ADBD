db.createCollection("diretores", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "nome", "nacionalidade", "data_nascimento"],
        properties: {
          _id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          nome: {
            bsonType: "string",
            maxLength: 100,
            description: "deve ser uma string com no máximo 100 caracteres e é obrigatório"
          },
          nacionalidade: {
            bsonType: "string",
            maxLength: 30,
            description: "deve ser uma string com no máximo 30 caracteres e é obrigatório"
          },
          data_nascimento: {
            bsonType: "date",
            description: "deve ser uma data e é obrigatório"
          }
        }
      }
    },
    validationLevel: "strict",
    validationAction: "error"
  });
  

  db.createCollection("atores", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "nome", "data_nascimento"],
        properties: {
          _id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          nome: {
            bsonType: "string",
            maxLength: 100,
            description: "deve ser uma string com no máximo 100 caracteres e é obrigatório"
          },
          data_nascimento: {
            bsonType: "date",
            description: "deve ser uma data e é obrigatório"
          }
        }
      }
    },
    validationLevel: "strict",
    validationAction: "error"
  });
  

  db.createCollection("generos", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "nome"],
        properties: {
          _id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          nome: {
            bsonType: "string",
            maxLength: 30,
            description: "deve ser uma string com no máximo 30 caracteres e é obrigatório"
          }
        }
      }
    },
    validationLevel: "strict",
    validationAction: "error"
  });
  

  db.createCollection("filmes", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "titulo", "duracao_minutos", "ano_lancamento", "diretor_id", "diretor", "atores", "generos"],
        properties: {
          _id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          titulo: {
            bsonType: "string",
            description: "deve ser uma string e é obrigatório"
          },
          duracao_minutos: {
            bsonType: "int",
            minimum: 1,
            description: "deve ser um inteiro positivo e é obrigatório"
          },
          ano_lancamento: {
            bsonType: "int",
            minimum: 1888, 
            maximum: 2100,
            description: "deve ser um ano válido entre 1888 e 2100 e é obrigatório"
          },
          diretor_id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          diretor: {
            bsonType: "object",
            required: ["_id", "nome", "nacionalidade"],
            properties: {
              _id: { bsonType: "int" },
              nome: { bsonType: "string", maxLength: 100 },
              nacionalidade: { bsonType: "string", maxLength: 30 }
            },
            description: "deve ser um objeto com informações do diretor e é obrigatório"
          },
          atores: {
            bsonType: "array",
            minItems: 1,
            items: {
              bsonType: "object",
              required: ["_id", "nome", "data_nascimento"],
              properties: {
                _id: { bsonType: "int" },
                nome: { bsonType: "string", maxLength: 100 },
                data_nascimento: { bsonType: "date" }
              }
            },
            description: "deve ser um array com pelo menos um ator e é obrigatório"
          },
          generos: {
            bsonType: "array",
            minItems: 1,
            items: {
              bsonType: "object",
              required: ["_id", "nome"],
              properties: {
                _id: { bsonType: "int" },
                nome: { bsonType: "string", maxLength: 30 }
              }
            },
            description: "deve ser um array com pelo menos um gênero e é obrigatório"
          }
        }
      }
    },
    validationLevel: "strict",
    validationAction: "error"
  });

  db.createCollection("usuarios", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "nome", "email", "telefone", "data_nascimento"],
        properties: {
          _id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          nome: {
            bsonType: "string",
            maxLength: 100,
            description: "deve ser uma string com no máximo 100 caracteres e é obrigatório"
          },
          email: {
            bsonType: "string",
            maxLength: 255,
            pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
            description: "deve ser um email válido com no máximo 255 caracteres e é obrigatório"
          },
          telefone: {
            bsonType: "string",
            maxLength: 20,
            description: "deve ser uma string com no máximo 20 caracteres e é obrigatório"
          },
          data_nascimento: {
            bsonType: "date",
            description: "deve ser uma data e é obrigatório"
          }
        }
      }
    },
    validationLevel: "strict",
    validationAction: "error"
  });
  
  db.usuarios.createIndex({ email: 1 }, { unique: true, name: "usuario_email_unique" });
  

  db.createCollection("listas", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "titulo", "data_criacao", "usuario_id", "filmes_ids"],
        properties: {
          _id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          titulo: {
            bsonType: "string",
            maxLength: 50,
            description: "deve ser uma string com no máximo 50 caracteres e é obrigatório"
          },
          descricao: {
            bsonType: ["string", "null"],
            maxLength: 1000,
            description: "deve ser uma string com no máximo 1000 caracteres ou null"
          },
          data_criacao: {
            bsonType: "date",
            description: "deve ser uma data e é obrigatório"
          },
          usuario_id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          filmes_ids: {
            bsonType: "array",
            items: {
              bsonType: "int"
            },
            description: "deve ser um array de inteiros (IDs de filmes) e é obrigatório"
          }
        }
      }
    },
    validationLevel: "strict",
    validationAction: "error"
  });
  

  db.createCollection("avaliacoes", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["_id", "nota", "data_avaliacao", "usuario_id", "filme_id"],
        properties: {
          _id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          nota: {
            bsonType: ["double", "decimal"],
            minimum: 0.0,
            maximum: 10.0,
            description: "deve ser um número entre 0.0 e 10.0 e é obrigatório"
          },
          data_avaliacao: {
            bsonType: "date",
            description: "deve ser uma data e é obrigatório"
          },
          comentario: {
            bsonType: ["string", "null"],
            maxLength: 1000,
            description: "deve ser uma string com no máximo 1000 caracteres ou null"
          },
          usuario_id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          },
          filme_id: {
            bsonType: "int",
            description: "deve ser um inteiro e é obrigatório"
          }
        }
      }
    },
    validationLevel: "strict",
    validationAction: "error"
  });

  db.filmes.createIndex({ "diretor_id": 1 });
  db.filmes.createIndex({ "ano_lancamento": 1 });
  db.filmes.createIndex({ "titulo": 1 });
  
  db.avaliacoes.createIndex({ "usuario_id": 1 });
  db.avaliacoes.createIndex({ "filme_id": 1 });
  db.avaliacoes.createIndex({ "nota": 1 });
  db.avaliacoes.createIndex({ "data_avaliacao": 1 });
  
  db.avaliacoes.createIndex({ "usuario_id": 1, "filme_id": 1 }, { unique: false });

  db.listas.createIndex({ "usuario_id": 1 });
  db.listas.createIndex({ "data_criacao": 1 });
  
  print("Validações e índices criados com sucesso!");