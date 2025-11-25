// 1. TOP 10 FILMES COM MAIOR MÉDIA DE AVALIAÇÃO
// Coleção: avaliacoes
[
  {
    $group: {
      _id: "$filme_id",
      media_avaliacao: { $avg: "$nota" },
      total_avaliacoes: { $sum: 1 }
    }
  },
  {
    $lookup: {
      from: "filmes",
      localField: "_id",
      foreignField: "_id",
      as: "filme"
    }
  },
  {
    $unwind: "$filme"
  },
  {
    $project: {
      filme_id: "$_id",
      titulo: "$filme.titulo",
      ano_lancamento: "$filme.ano_lancamento",
      media_avaliacao: { $round: ["$media_avaliacao", 2] },
      total_avaliacoes: 1
    }
  },
  {
    $match: {
      total_avaliacoes: { $gte: 1 }
    }
  },
  {
    $sort: { media_avaliacao: -1 }
  },
  {
    $limit: 10
  }
]

// 2. FILMES POR GÊNERO COM CONTAGEM
// Coleção: filmes
[
  {
    $unwind: "$generos"
  },
  {
    $group: {
      _id: "$generos.nome",
      total_filmes: { $sum: 1 }
    }
  },
  {
    $project: {
      genero: "$_id",
      total_filmes: 1
    }
  },
  {
    $sort: { total_filmes: -1 }
  }
]

// 3. DIRETORES COM MAIS FILMES
// Coleção: filmes
[
  {
    $group: {
      _id: "$diretor_id",
      diretor: { $first: "$diretor.nome" },
      nacionalidade: { $first: "$diretor.nacionalidade" },
      total_filmes: { $sum: 1 }
    }
  },
  {
    $project: {
      diretor_id: "$_id",
      diretor: 1,
      nacionalidade: 1,
      total_filmes: 1
    }
  },
  {
    $sort: { total_filmes: -1 }
  }
]

// 4. USUÁRIOS MAIS ATIVOS (MAIS AVALIAÇÕES)
// Coleção: avaliacoes
[
  {
    $group: {
      _id: "$usuario_id",
      total_avaliacoes: { $sum: 1 },
      media_notas_dadas: { $avg: "$nota" }
    }
  },
  {
    $lookup: {
      from: "usuarios",
      localField: "_id",
      foreignField: "_id",
      as: "usuario"
    }
  },
  {
    $unwind: "$usuario"
  },
  {
    $project: {
      usuario_id: "$_id",
      usuario: "$usuario.nome",
      email: "$usuario.email",
      total_avaliacoes: 1,
      media_notas_dadas: { $round: ["$media_notas_dadas", 2] }
    }
  },
  {
    $sort: { total_avaliacoes: -1 }
  },
  {
    $limit: 10
  }
]

// 5. FILMES LANÇADOS ENTRE 2000 E 2020 COM MÉDIA DE AVALIAÇÃO
// Coleção: filmes
[
  {
    $match: {
      ano_lancamento: { $gte: 2000, $lte: 2020 }
    }
  },
  {
    $lookup: {
      from: "avaliacoes",
      localField: "_id",
      foreignField: "filme_id",
      as: "avaliacoes"
    }
  },
  {
    $addFields: {
      media_avaliacao: {
        $cond: {
          if: { $gt: [{ $size: "$avaliacoes" }, 0] },
          then: { $avg: "$avaliacoes.nota" },
          else: null
        }
      },
      total_avaliacoes: { $size: "$avaliacoes" }
    }
  },
  {
    $project: {
      filme_id: "$_id",
      titulo: 1,
      ano_lancamento: 1,
      diretor: "$diretor.nome",
      media_avaliacao: { $round: ["$media_avaliacao", 2] },
      total_avaliacoes: 1
    }
  },
  {
    $sort: { media_avaliacao: -1, ano_lancamento: -1 }
  }
]

// 6. LISTAS COM MAIS FILMES
// Coleção: listas
[
  {
    $addFields: {
      total_filmes: { $size: { $ifNull: ["$filmes_ids", []] } }
    }
  },
  {
    $lookup: {
      from: "usuarios",
      localField: "usuario_id",
      foreignField: "_id",
      as: "usuario"
    }
  },
  {
    $unwind: "$usuario"
  },
  {
    $project: {
      lista_id: "$_id",
      lista: "$titulo",
      criador: "$usuario.nome",
      total_filmes: 1
    }
  },
  {
    $sort: { total_filmes: -1 }
  },
  {
    $limit: 10
  }
]

// 7. FILMES DE AÇÃO COM MÉDIA DE AVALIAÇÃO SUPERIOR A 8.0
// Coleção: filmes
[
  {
    $match: {
      "generos.nome": "Ação"
    }
  },
  {
    $lookup: {
      from: "avaliacoes",
      localField: "_id",
      foreignField: "filme_id",
      as: "avaliacoes"
    }
  },
  {
    $addFields: {
      media_avaliacao: { $avg: "$avaliacoes.nota" },
      total_avaliacoes: { $size: "$avaliacoes" }
    }
  },
  {
    $match: {
      media_avaliacao: { $gt: 8.0 }
    }
  },
  {
    $project: {
      filme_id: "$_id",
      titulo: 1,
      ano_lancamento: 1,
      media_avaliacao: { $round: ["$media_avaliacao", 2] },
      total_avaliacoes: 1
    }
  },
  {
    $sort: { media_avaliacao: -1 }
  }
]

// 8. ATORES QUE PARTICIPARAM DE MAIS FILMES
// Coleção: filmes
[
  {
    $unwind: "$atores"
  },
  {
    $group: {
      _id: "$atores._id",
      nome: { $first: "$atores.nome" },
      total_filmes: { $sum: 1 }
    }
  },
  {
    $project: {
      ator_id: "$_id",
      ator: "$nome",
      total_filmes: 1
    }
  },
  {
    $sort: { total_filmes: -1 }
  },
  {
    $limit: 10
  }
]

// 9. FILMES COM MAIS DE 5 AVALIAÇÕES E MÉDIA SUPERIOR A 8.5
// Coleção: filmes
[
  {
    $lookup: {
      from: "avaliacoes",
      localField: "_id",
      foreignField: "filme_id",
      as: "avaliacoes"
    }
  },
  {
    $addFields: {
      media_avaliacao: { $avg: "$avaliacoes.nota" },
      total_avaliacoes: { $size: "$avaliacoes" }
    }
  },
  {
    $match: {
      total_avaliacoes: { $gt: 5 },
      media_avaliacao: { $gt: 8.5 }
    }
  },
  {
    $project: {
      filme_id: "$_id",
      titulo: 1,
      ano_lancamento: 1,
      diretor: "$diretor.nome",
      media_avaliacao: { $round: ["$media_avaliacao", 2] },
      total_avaliacoes: 1
    }
  },
  {
    $sort: { media_avaliacao: -1 }
  }
]

// 10. DISTRIBUIÇÃO DE AVALIAÇÕES POR NOTA
// Coleção: avaliacoes
[
  {
    $group: {
      _id: "$nota",
      quantidade: { $sum: 1 }
    }
  },
  {
    $project: {
      nota: "$_id",
      quantidade: 1
    }
  },
  {
    $sort: { nota: -1 }
  }
]

// 11. FILMES POR DÉCADA COM MÉDIA DE AVALIAÇÃO
// Coleção: filmes
[
  {
    $addFields: {
      decada: {
        $multiply: [
          { $floor: { $divide: ["$ano_lancamento", 10] } },
          10
        ]
      }
    }
  },
  {
    $lookup: {
      from: "avaliacoes",
      localField: "_id",
      foreignField: "filme_id",
      as: "avaliacoes"
    }
  },
  {
    $addFields: {
      media_filme: {
        $cond: {
          if: { $gt: [{ $size: "$avaliacoes" }, 0] },
          then: { $avg: "$avaliacoes.nota" },
          else: null
        }
      }
    }
  },
  {
    $group: {
      _id: "$decada",
      total_filmes: { $sum: 1 },
      medias: { $push: "$media_filme" }
    }
  },
  {
    $addFields: {
      media_geral_avaliacao: {
        $avg: {
          $filter: {
            input: "$medias",
            as: "media",
            cond: { $ne: ["$$media", null] }
          }
        }
      }
    }
  },
  {
    $project: {
      decada: "$_id",
      total_filmes: 1,
      media_geral_avaliacao: { $round: ["$media_geral_avaliacao", 2] }
    }
  },
  {
    $sort: { decada: -1 }
  }
]

// 12. FILMES COM TODOS OS GÊNEROS ASSOCIADOS
// Coleção: filmes
[
  {
    $project: {
      filme_id: "$_id",
      titulo: 1,
      generos: {
        $reduce: {
          input: "$generos",
          initialValue: "",
          in: {
            $cond: {
              if: { $eq: ["$$value", ""] },
              then: "$$this.nome",
              else: { $concat: ["$$value", ", ", "$$this.nome"] }
            }
          }
        }
      }
    }
  },
  {
    $sort: { titulo: 1 }
  }
]

// 13. USUÁRIOS E SUAS LISTAS DE FILMES
// Coleção: usuarios
[
  {
    $lookup: {
      from: "listas",
      localField: "_id",
      foreignField: "usuario_id",
      as: "listas"
    }
  },
  {
    $addFields: {
      total_listas: { $size: "$listas" },
      total_filmes_em_listas: {
        $sum: {
          $map: {
            input: "$listas",
            as: "lista",
            in: { $size: { $ifNull: ["$$lista.filmes_ids", []] } }
          }
        }
      }
    }
  },
  {
    $project: {
      usuario_id: "$_id",
      usuario: "$nome",
      total_listas: 1,
      total_filmes_em_listas: 1
    }
  },
  {
    $sort: { total_listas: -1 }
  }
]

// 14. FILMES MAIS RECENTES COM AVALIAÇÕES
// Coleção: filmes
[
  {
    $match: {
      ano_lancamento: { $gte: 2010 }
    }
  },
  {
    $lookup: {
      from: "avaliacoes",
      localField: "_id",
      foreignField: "filme_id",
      as: "avaliacoes"
    }
  },
  {
    $addFields: {
      media_avaliacao: {
        $cond: {
          if: { $gt: [{ $size: "$avaliacoes" }, 0] },
          then: { $avg: "$avaliacoes.nota" },
          else: null
        }
      },
      total_avaliacoes: { $size: "$avaliacoes" }
    }
  },
  {
    $project: {
      filme_id: "$_id",
      titulo: 1,
      ano_lancamento: 1,
      media_avaliacao: { $round: ["$media_avaliacao", 2] },
      total_avaliacoes: 1
    }
  },
  {
    $sort: { ano_lancamento: -1, media_avaliacao: -1 }
  },
  {
    $limit: 20
  }
]

// 15. COMPARAÇÃO: FILMES COM E SEM AVALIAÇÕES
// Coleção: filmes
[
  {
    $lookup: {
      from: "avaliacoes",
      localField: "_id",
      foreignField: "filme_id",
      as: "avaliacoes"
    }
  },
  {
    $facet: {
      "total_filmes": [{ $count: "count" }],
      "filmes_com_avaliacao": [
        {
          $match: {
            avaliacoes: { $ne: [] }
          }
        },
        { $count: "count" }
      ],
      "filmes_sem_avaliacao": [
        {
          $match: {
            avaliacoes: { $eq: [] }
          }
        },
        { $count: "count" }
      ],
      "estatisticas_avaliacoes": [
        {
          $unwind: {
            path: "$avaliacoes",
            preserveNullAndEmptyArrays: false
          }
        },
        {
          $group: {
            _id: null,
            total_avaliacoes: { $sum: 1 },
            media_geral_notas: { $avg: "$avaliacoes.nota" }
          }
        }
      ]
    }
  },
  {
    $project: {
      total_filmes: { $arrayElemAt: ["$total_filmes.count", 0] },
      filmes_com_avaliacao: { $arrayElemAt: ["$filmes_com_avaliacao.count", 0] },
      filmes_sem_avaliacao: { $arrayElemAt: ["$filmes_sem_avaliacao.count", 0] },
      total_avaliacoes: { $arrayElemAt: ["$estatisticas_avaliacoes.total_avaliacoes", 0] },
      media_geral_notas: {
        $round: [{ $arrayElemAt: ["$estatisticas_avaliacoes.media_geral_notas", 0] }, 2]
      }
    }
  }
]

// 16. MÉDIA DE AVALIAÇÃO DE CADA FILME
// Coleção: filmes
[
  {
    $lookup: {
      from: "avaliacoes",
      localField: "_id",
      foreignField: "filme_id",
      as: "avaliacoes"
    }
  },
  {
    $addFields: {
      media_avaliacao: {
        $cond: {
          if: { $gt: [{ $size: "$avaliacoes" }, 0] },
          then: { $avg: "$avaliacoes.nota" },
          else: null
        }
      },
      total_avaliacoes: { $size: "$avaliacoes" }
    }
  },
  {
    $project: {
      filme_id: "$_id",
      titulo: 1,
      ano_lancamento: 1,
      media_avaliacao: { $round: ["$media_avaliacao", 2] },
      total_avaliacoes: 1
    }
  },
  {
    $sort: { media_avaliacao: -1 }
  }
]
