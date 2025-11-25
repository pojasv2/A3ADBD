db.diretores.drop();
db.atores.drop();
db.generos.drop();
db.filmes.drop();
db.usuarios.drop();
db.listas.drop();
db.avaliacoes.drop();

print("Coleções limpas. Iniciando inserção de dados...\n");

// ============================================
// 1. INSERIR DIRETORES
// ============================================
  db.diretores.insertMany([
  { _id: 1, nome: 'Christopher Nolan', nacionalidade: 'Britânico', data_nascimento: ISODate('1970-07-30') },
  { _id: 2, nome: 'James Cameron', nacionalidade: 'Canadense', data_nascimento: ISODate('1954-08-16') },
  { _id: 3, nome: 'Quentin Tarantino', nacionalidade: 'Americano', data_nascimento: ISODate('1963-03-27') },
  { _id: 4, nome: 'Peter Jackson', nacionalidade: 'Neozelandês', data_nascimento: ISODate('1961-10-31') },
  { _id: 5, nome: 'Steven Spielberg', nacionalidade: 'Americano', data_nascimento: ISODate('1946-12-18') },
  { _id: 6, nome: 'Ridley Scott', nacionalidade: 'Britânico', data_nascimento: ISODate('1937-11-30') },
  { _id: 7, nome: 'David Fincher', nacionalidade: 'Americano', data_nascimento: ISODate('1962-08-28') },
  { _id: 8, nome: 'Martin Scorsese', nacionalidade: 'Americano', data_nascimento: ISODate('1942-11-17') },
  { _id: 9, nome: 'George Lucas', nacionalidade: 'Americano', data_nascimento: ISODate('1944-05-14') },
  { _id: 10, nome: 'Denis Villeneuve', nacionalidade: 'Canadense', data_nascimento: ISODate('1967-10-03') },
  { _id: 11, nome: 'Lana Wachowski', nacionalidade: 'Americana', data_nascimento: ISODate('1965-06-21') },
  { _id: 12, nome: 'Frank Darabont', nacionalidade: 'Francês-Americano', data_nascimento: ISODate('1959-01-28') },
  { _id: 13, nome: 'Francis Ford Coppola', nacionalidade: 'Americano', data_nascimento: ISODate('1939-04-07') },
  { _id: 14, nome: 'Todd Phillips', nacionalidade: 'Americano', data_nascimento: ISODate('1970-12-20') },
  { _id: 15, nome: 'Alejandro González Iñárritu', nacionalidade: 'Mexicano', data_nascimento: ISODate('1963-08-15') },
  { _id: 16, nome: 'Jonathan Demme', nacionalidade: 'Americano', data_nascimento: ISODate('1944-02-22') },
  { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano', data_nascimento: ISODate('1928-07-26') },
  { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico', data_nascimento: ISODate('1899-08-13') },
  { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano', data_nascimento: ISODate('1930-05-31') },
  { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano', data_nascimento: ISODate('1958-08-25') },
  { _id: 21, nome: 'Wes Anderson', nacionalidade: 'Americano', data_nascimento: ISODate('1969-05-01') },
  { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano', data_nascimento: ISODate('1954-11-29') },
  { _id: 23, nome: 'Paul Thomas Anderson', nacionalidade: 'Americano', data_nascimento: ISODate('1970-06-26') },
  { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano', data_nascimento: ISODate('1969-02-12') },
  { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico', data_nascimento: ISODate('1956-10-20') },
  { _id: 26, nome: 'Guy Ritchie', nacionalidade: 'Britânico', data_nascimento: ISODate('1968-09-10') },
  { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico', data_nascimento: ISODate('1965-08-01') },
  { _id: 28, nome: 'Bong Joon-ho', nacionalidade: 'Sul-Coreano', data_nascimento: ISODate('1969-09-14') },
  { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano', data_nascimento: ISODate('1963-08-23') },
  { _id: 30, nome: 'Hayao Miyazaki', nacionalidade: 'Japonês', data_nascimento: ISODate('1941-01-05') },
  { _id: 31, nome: 'Akira Kurosawa', nacionalidade: 'Japonês', data_nascimento: ISODate('1910-03-23') },
  { _id: 32, nome: 'Pedro Almodóvar', nacionalidade: 'Espanhol', data_nascimento: ISODate('1949-09-25') },
  { _id: 33, nome: 'Guillermo del Toro', nacionalidade: 'Mexicano', data_nascimento: ISODate('1964-10-09') },
  { _id: 34, nome: 'Alfonso Cuarón', nacionalidade: 'Mexicano', data_nascimento: ISODate('1961-11-28') },
  { _id: 35, nome: 'Damien Chazelle', nacionalidade: 'Americano', data_nascimento: ISODate('1985-01-19') },
  { _id: 36, nome: 'Jordan Peele', nacionalidade: 'Americano', data_nascimento: ISODate('1979-02-21') },
  { _id: 37, nome: 'Greta Gerwig', nacionalidade: 'Americana', data_nascimento: ISODate('1983-08-04') },
  { _id: 38, nome: 'Ari Aster', nacionalidade: 'Americano', data_nascimento: ISODate('1986-07-15') },
  { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano', data_nascimento: ISODate('1952-05-14') },
  { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano', data_nascimento: ISODate('1954-03-01') },
  { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano', data_nascimento: ISODate('1965-02-17') },
  { _id: 42, nome: 'Zack Snyder', nacionalidade: 'Americano', data_nascimento: ISODate('1966-03-01') },
  { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano', data_nascimento: ISODate('1966-06-27') },
  { _id: 44, nome: 'Patty Jenkins', nacionalidade: 'Americana', data_nascimento: ISODate('1971-07-24') },
  { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano', data_nascimento: ISODate('1986-05-23') },
  { _id: 46, nome: 'Taika Waititi', nacionalidade: 'Neozelandês', data_nascimento: ISODate('1975-08-16') },
  { _id: 47, nome: 'Edgar Wright', nacionalidade: 'Britânico', data_nascimento: ISODate('1974-04-18') },
  { _id: 48, nome: 'Christopher McQuarrie', nacionalidade: 'Americano', data_nascimento: ISODate('1968-06-12') },
  { _id: 49, nome: 'Chad Stahelski', nacionalidade: 'Americano', data_nascimento: ISODate('1968-09-20') },
  { _id: 50, nome: 'James Wan', nacionalidade: 'Australiano', data_nascimento: ISODate('1977-02-26') }
  ]);

  db.atores.insertMany([
  { _id: 1, nome: 'Matthew McConaughey', data_nascimento: ISODate('1969-11-04') },
  { _id: 2, nome: 'Christian Bale', data_nascimento: ISODate('1974-01-30') },
  { _id: 3, nome: 'Hugh Jackman', data_nascimento: ISODate('1968-10-12') },
  { _id: 4, nome: 'Leonardo DiCaprio', data_nascimento: ISODate('1974-11-11') },
  { _id: 5, nome: 'Arnold Schwarzenegger', data_nascimento: ISODate('1947-07-30') },
  { _id: 6, nome: 'Sam Worthington', data_nascimento: ISODate('1976-08-02') },
  { _id: 7, nome: 'Jamie Foxx', data_nascimento: ISODate('1967-12-13') },
  { _id: 8, nome: 'John Travolta', data_nascimento: ISODate('1954-02-18') },
  { _id: 9, nome: 'Brad Pitt', data_nascimento: ISODate('1963-12-18') },
  { _id: 10, nome: 'Elijah Wood', data_nascimento: ISODate('1981-01-28') },
  { _id: 11, nome: 'Sam Neill', data_nascimento: ISODate('1947-09-14') },
  { _id: 12, nome: 'Tom Cruise', data_nascimento: ISODate('1962-07-03') },
  { _id: 13, nome: 'Tom Hanks', data_nascimento: ISODate('1956-07-09') },
  { _id: 14, nome: 'Henry Thomas', data_nascimento: ISODate('1971-09-09') },
  { _id: 15, nome: 'Harrison Ford', data_nascimento: ISODate('1942-07-13') },
  { _id: 16, nome: 'Matt Damon', data_nascimento: ISODate('1970-10-08') },
  { _id: 17, nome: 'Sigourney Weaver', data_nascimento: ISODate('1949-10-08') },
  { _id: 18, nome: 'Russell Crowe', data_nascimento: ISODate('1964-04-07') },
  { _id: 19, nome: 'Ben Affleck', data_nascimento: ISODate('1972-08-15') },
  { _id: 20, nome: 'Edward Norton', data_nascimento: ISODate('1969-08-18') },
  { _id: 21, nome: 'Jesse Eisenberg', data_nascimento: ISODate('1983-10-05') },
  { _id: 22, nome: 'Robert De Niro', data_nascimento: ISODate('1943-08-17') },
  { _id: 23, nome: 'Mark Hamill', data_nascimento: ISODate('1951-09-25') },
  { _id: 24, nome: 'Amy Adams', data_nascimento: ISODate('1974-08-20') },
  { _id: 25, nome: 'Ryan Gosling', data_nascimento: ISODate('1980-11-12') },
  { _id: 26, nome: 'Timothée Chalamet', data_nascimento: ISODate('1995-12-27') },
  { _id: 27, nome: 'Keanu Reeves', data_nascimento: ISODate('1964-09-02') },
  { _id: 28, nome: 'Tim Robbins', data_nascimento: ISODate('1958-10-16') },
  { _id: 29, nome: 'Aras Bulut İynemli', data_nascimento: ISODate('1990-08-25') },
  { _id: 30, nome: 'Al Pacino', data_nascimento: ISODate('1940-04-25') },
  { _id: 31, nome: 'Marlon Brando', data_nascimento: ISODate('1924-04-03') },
  { _id: 32, nome: 'Joaquin Phoenix', data_nascimento: ISODate('1974-10-28') },
  { _id: 33, nome: 'Jodie Foster', data_nascimento: ISODate('1962-11-19') },
  { _id: 34, nome: 'Scarlett Johansson', data_nascimento: ISODate('1984-11-22') },
  { _id: 35, nome: 'Chris Evans', data_nascimento: ISODate('1981-06-13') },
  { _id: 36, nome: 'Robert Downey Jr.', data_nascimento: ISODate('1965-04-04') },
  { _id: 37, nome: 'Chris Hemsworth', data_nascimento: ISODate('1983-08-11') },
  { _id: 38, nome: 'Mark Ruffalo', data_nascimento: ISODate('1967-11-22') },
  { _id: 39, nome: 'Jeremy Renner', data_nascimento: ISODate('1971-01-07') },
  { _id: 40, nome: 'Samuel L. Jackson', data_nascimento: ISODate('1948-12-21') },
  { _id: 41, nome: 'Denzel Washington', data_nascimento: ISODate('1954-12-28') },
  { _id: 42, nome: 'Will Smith', data_nascimento: ISODate('1968-09-25') },
  { _id: 43, nome: 'Morgan Freeman', data_nascimento: ISODate('1937-06-01') },
  { _id: 44, nome: 'Anthony Hopkins', data_nascimento: ISODate('1937-12-31') },
  { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') },
  { _id: 46, nome: 'Jake Gyllenhaal', data_nascimento: ISODate('1980-12-19') },
  { _id: 47, nome: 'Ryan Reynolds', data_nascimento: ISODate('1976-10-23') },
  { _id: 48, nome: 'Hugh Grant', data_nascimento: ISODate('1960-09-09') },
  { _id: 49, nome: 'Colin Firth', data_nascimento: ISODate('1960-09-10') },
  { _id: 50, nome: 'Daniel Day-Lewis', data_nascimento: ISODate('1957-04-29') },
  { _id: 51, nome: 'Michael Fassbender', data_nascimento: ISODate('1977-04-02') },
  { _id: 52, nome: 'James McAvoy', data_nascimento: ISODate('1979-04-21') },
  { _id: 53, nome: 'Benedict Cumberbatch', data_nascimento: ISODate('1976-07-19') },
  { _id: 54, nome: 'Tom Hardy', data_nascimento: ISODate('1977-09-15') },
  { _id: 55, nome: 'Cillian Murphy', data_nascimento: ISODate('1976-05-25') },
  { _id: 56, nome: 'Idris Elba', data_nascimento: ISODate('1972-09-06') },
  { _id: 57, nome: 'Chiwetel Ejiofor', data_nascimento: ISODate('1977-07-10') },
  { _id: 58, nome: 'Lupita Nyong\'o', data_nascimento: ISODate('1983-03-01') },
  { _id: 59, nome: 'Viola Davis', data_nascimento: ISODate('1965-08-11') },
  { _id: 60, nome: 'Octavia Spencer', data_nascimento: ISODate('1970-05-25') },
  { _id: 61, nome: 'Emma Stone', data_nascimento: ISODate('1988-11-06') },
  { _id: 62, nome: 'Jennifer Lawrence', data_nascimento: ISODate('1990-08-15') },
  { _id: 63, nome: 'Natalie Portman', data_nascimento: ISODate('1981-06-09') },
  { _id: 64, nome: 'Anne Hathaway', data_nascimento: ISODate('1982-11-12') },
  { _id: 65, nome: 'Meryl Streep', data_nascimento: ISODate('1949-06-22') },
  { _id: 66, nome: 'Cate Blanchett', data_nascimento: ISODate('1969-05-14') },
  { _id: 67, nome: 'Nicole Kidman', data_nascimento: ISODate('1967-06-20') },
  { _id: 68, nome: 'Charlize Theron', data_nascimento: ISODate('1975-08-07') },
  { _id: 69, nome: 'Margot Robbie', data_nascimento: ISODate('1990-07-02') },
  { _id: 70, nome: 'Gal Gadot', data_nascimento: ISODate('1985-04-30') },
  { _id: 71, nome: 'Zendaya', data_nascimento: ISODate('1996-09-01') },
  { _id: 72, nome: 'Florence Pugh', data_nascimento: ISODate('1996-01-03') },
  { _id: 73, nome: 'Anya Taylor-Joy', data_nascimento: ISODate('1996-04-16') },
  { _id: 74, nome: 'Saoirse Ronan', data_nascimento: ISODate('1994-04-12') },
  { _id: 75, nome: 'Emma Watson', data_nascimento: ISODate('1990-04-15') },
  { _id: 76, nome: 'Daniel Radcliffe', data_nascimento: ISODate('1989-07-23') },
  { _id: 77, nome: 'Rupert Grint', data_nascimento: ISODate('1988-08-24') },
  { _id: 78, nome: 'Tom Holland', data_nascimento: ISODate('1996-06-01') },
  { _id: 79, nome: 'Tobey Maguire', data_nascimento: ISODate('1975-06-27') },
  { _id: 80, nome: 'Andrew Garfield', data_nascimento: ISODate('1983-08-20') },
  { _id: 81, nome: 'Zac Efron', data_nascimento: ISODate('1987-10-18') },
  { _id: 82, nome: 'Miles Teller', data_nascimento: ISODate('1987-02-20') },
  { _id: 83, nome: 'Ansel Elgort', data_nascimento: ISODate('1994-03-14') },
  { _id: 84, nome: 'Asa Butterfield', data_nascimento: ISODate('1997-04-01') },
  { _id: 85, nome: 'Noah Schnapp', data_nascimento: ISODate('2004-10-03') },
  { _id: 86, nome: 'Finn Wolfhard', data_nascimento: ISODate('2002-12-23') },
  { _id: 87, nome: 'Millie Bobby Brown', data_nascimento: ISODate('2004-02-19') },
  { _id: 88, nome: 'Dwayne Johnson', data_nascimento: ISODate('1972-05-02') },
  { _id: 89, nome: 'Jason Statham', data_nascimento: ISODate('1967-07-26') },
  { _id: 90, nome: 'Vin Diesel', data_nascimento: ISODate('1967-07-18') },
  { _id: 91, nome: 'Paul Walker', data_nascimento: ISODate('1973-09-12') },
  { _id: 92, nome: 'Michelle Rodriguez', data_nascimento: ISODate('1978-07-12') },
  { _id: 93, nome: 'Jordana Brewster', data_nascimento: ISODate('1980-04-26') },
  { _id: 94, nome: 'Tyrese Gibson', data_nascimento: ISODate('1978-12-30') },
  { _id: 95, nome: 'Ludacris', data_nascimento: ISODate('1977-09-11') },
  { _id: 96, nome: 'Sung Kang', data_nascimento: ISODate('1972-04-08') },
  { _id: 97, nome: 'Lucas Black', data_nascimento: ISODate('1982-11-29') },
  { _id: 98, nome: 'John Cena', data_nascimento: ISODate('1977-04-23') },
  { _id: 99, nome: 'Oscar Isaac', data_nascimento: ISODate('1979-03-09') },
  { _id: 100, nome: 'Jason Momoa', data_nascimento: ISODate('1979-08-01') }
  ]);

  db.generos.insertMany([
  { _id: 1, nome: 'Ação' },
  { _id: 2, nome: 'Aventura' },
  { _id: 3, nome: 'Ficção Científica' },
  { _id: 4, nome: 'Drama' },
  { _id: 5, nome: 'Suspense' },
  { _id: 6, nome: 'Terror' },
  { _id: 7, nome: 'Fantasia' },
  { _id: 8, nome: 'Crime' },
  { _id: 9, nome: 'Biografia' },
  { _id: 10, nome: 'Guerra' },
  { _id: 11, nome: 'Mistério' }
  ]);

  db.filmes.insertMany([
  {
    _id: 1,
    titulo: 'Interestelar',
    duracao_minutos: 169,
    ano_lancamento: 2014,
    diretor_id: 1,
    diretor: { _id: 1, nome: 'Christopher Nolan', nacionalidade: 'Britânico' },
    atores: [
      { _id: 1, nome: 'Matthew McConaughey', data_nascimento: ISODate('1969-11-04') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 4, nome: 'Drama' },
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 2,
    titulo: 'A Origem',
    duracao_minutos: 148,
    ano_lancamento: 2010,
    diretor_id: 1,
    diretor: { _id: 1, nome: 'Christopher Nolan', nacionalidade: 'Britânico' },
    atores: [
      { _id: 4, nome: 'Leonardo DiCaprio', data_nascimento: ISODate('1974-11-11') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 5, nome: 'Suspense' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 3,
    titulo: 'O Cavaleiro das Trevas',
    duracao_minutos: 152,
    ano_lancamento: 2008,
    diretor_id: 1,
    diretor: { _id: 1, nome: 'Christopher Nolan', nacionalidade: 'Britânico' },
    atores: [
      { _id: 2, nome: 'Christian Bale', data_nascimento: ISODate('1974-01-30') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' },
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 4,
    titulo: 'O Exterminador do Futuro 2',
    duracao_minutos: 137,
    ano_lancamento: 1991,
    diretor_id: 2,
    diretor: { _id: 2, nome: 'James Cameron', nacionalidade: 'Canadense' },
    atores: [
      { _id: 5, nome: 'Arnold Schwarzenegger', data_nascimento: ISODate('1947-07-30') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' },
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 5,
    titulo: 'Avatar',
    duracao_minutos: 162,
    ano_lancamento: 2009,
    diretor_id: 2,
    diretor: { _id: 2, nome: 'James Cameron', nacionalidade: 'Canadense' },
    atores: [
      { _id: 6, nome: 'Sam Worthington', data_nascimento: ISODate('1976-08-02') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 2, nome: 'Aventura' },
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 6,
    titulo: 'Titanic',
    duracao_minutos: 195,
    ano_lancamento: 1997,
    diretor_id: 2,
    diretor: { _id: 2, nome: 'James Cameron', nacionalidade: 'Canadense' },
    atores: [
      { _id: 4, nome: 'Leonardo DiCaprio', data_nascimento: ISODate('1974-11-11') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 2, nome: 'Aventura' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 7,
    titulo: 'Pulp Fiction',
    duracao_minutos: 154,
    ano_lancamento: 1994,
    diretor_id: 3,
    diretor: { _id: 3, nome: 'Quentin Tarantino', nacionalidade: 'Americano' },
    atores: [
      { _id: 8, nome: 'John Travolta', data_nascimento: ISODate('1954-02-18') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 8,
    titulo: 'Bastardos Inglórios',
    duracao_minutos: 153,
    ano_lancamento: 2009,
    diretor_id: 3,
    diretor: { _id: 3, nome: 'Quentin Tarantino', nacionalidade: 'Americano' },
    atores: [
      { _id: 9, nome: 'Brad Pitt', data_nascimento: ISODate('1963-12-18') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' },
      { _id: 1, nome: 'Ação' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 9,
    titulo: 'Django Livre',
    duracao_minutos: 165,
    ano_lancamento: 2012,
    diretor_id: 3,
    diretor: { _id: 3, nome: 'Quentin Tarantino', nacionalidade: 'Americano' },
    atores: [
      { _id: 7, nome: 'Jamie Foxx', data_nascimento: ISODate('1967-12-13') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' },
      { _id: 1, nome: 'Ação' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 10,
    titulo: 'O Senhor dos Anéis: A Sociedade do Anel',
    duracao_minutos: 178,
    ano_lancamento: 2001,
    diretor_id: 4,
    diretor: { _id: 4, nome: 'Peter Jackson', nacionalidade: 'Neozelandês' },
    atores: [
      { _id: 10, nome: 'Elijah Wood', data_nascimento: ISODate('1981-01-28') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' },
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 11,
    titulo: 'O Senhor dos Anéis: As Duas Torres',
    duracao_minutos: 179,
    ano_lancamento: 2002,
    diretor_id: 4,
    diretor: { _id: 4, nome: 'Peter Jackson', nacionalidade: 'Neozelandês' },
    atores: [
      { _id: 10, nome: 'Elijah Wood', data_nascimento: ISODate('1981-01-28') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' },
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 12,
    titulo: 'O Senhor dos Anéis: O Retorno do Rei',
    duracao_minutos: 201,
    ano_lancamento: 2003,
    diretor_id: 4,
    diretor: { _id: 4, nome: 'Peter Jackson', nacionalidade: 'Neozelandês' },
    atores: [
      { _id: 10, nome: 'Elijah Wood', data_nascimento: ISODate('1981-01-28') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' },
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 13,
    titulo: 'Jurassic Park',
    duracao_minutos: 127,
    ano_lancamento: 1993,
    diretor_id: 5,
    diretor: { _id: 5, nome: 'Steven Spielberg', nacionalidade: 'Americano' },
    atores: [
      { _id: 11, nome: 'Sam Neill', data_nascimento: ISODate('1947-09-14') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' },
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 14,
    titulo: 'E.T. - O Extraterrestre',
    duracao_minutos: 115,
    ano_lancamento: 1982,
    diretor_id: 5,
    diretor: { _id: 5, nome: 'Steven Spielberg', nacionalidade: 'Americano' },
    atores: [
      { _id: 14, nome: 'Henry Thomas', data_nascimento: ISODate('1971-09-09') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 15,
    titulo: 'Indiana Jones e Os Caçadores da Arca Perdida',
    duracao_minutos: 115,
    ano_lancamento: 1981,
    diretor_id: 5,
    diretor: { _id: 5, nome: 'Steven Spielberg', nacionalidade: 'Americano' },
    atores: [
      { _id: 15, nome: 'Harrison Ford', data_nascimento: ISODate('1942-07-13') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 16,
    titulo: 'Gladiador',
    duracao_minutos: 155,
    ano_lancamento: 2000,
    diretor_id: 6,
    diretor: { _id: 6, nome: 'Ridley Scott', nacionalidade: 'Britânico' },
    atores: [
      { _id: 18, nome: 'Russell Crowe', data_nascimento: ISODate('1964-04-07') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 17,
    titulo: 'Alien: O Oitavo Passageiro',
    duracao_minutos: 117,
    ano_lancamento: 1979,
    diretor_id: 6,
    diretor: { _id: 6, nome: 'Ridley Scott', nacionalidade: 'Britânico' },
    atores: [
      { _id: 17, nome: 'Sigourney Weaver', data_nascimento: ISODate('1949-10-08') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' },
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 18,
    titulo: 'Blade Runner',
    duracao_minutos: 117,
    ano_lancamento: 1982,
    diretor_id: 6,
    diretor: { _id: 6, nome: 'Ridley Scott', nacionalidade: 'Britânico' },
    atores: [
      { _id: 15, nome: 'Harrison Ford', data_nascimento: ISODate('1942-07-13') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 19,
    titulo: 'Clube da Luta',
    duracao_minutos: 139,
    ano_lancamento: 1999,
    diretor_id: 7,
    diretor: { _id: 7, nome: 'David Fincher', nacionalidade: 'Americano' },
    atores: [
      { _id: 20, nome: 'Edward Norton', data_nascimento: ISODate('1969-08-18') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 20,
    titulo: 'Garota Exemplar',
    duracao_minutos: 149,
    ano_lancamento: 2014,
    diretor_id: 7,
    diretor: { _id: 7, nome: 'David Fincher', nacionalidade: 'Americano' },
    atores: [
      { _id: 19, nome: 'Ben Affleck', data_nascimento: ISODate('1972-08-15') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 21,
    titulo: 'Seven: Os Sete Crimes Capitais',
    duracao_minutos: 127,
    ano_lancamento: 1995,
    diretor_id: 7,
    diretor: { _id: 7, nome: 'David Fincher', nacionalidade: 'Americano' },
    atores: [
      { _id: 9, nome: 'Brad Pitt', data_nascimento: ISODate('1963-12-18') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' },
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 22,
    titulo: 'O Lobo de Wall Street',
    duracao_minutos: 180,
    ano_lancamento: 2013,
    diretor_id: 8,
    diretor: { _id: 8, nome: 'Martin Scorsese', nacionalidade: 'Americano' },
    atores: [
      { _id: 4, nome: 'Leonardo DiCaprio', data_nascimento: ISODate('1974-11-11') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 8, nome: 'Crime' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 23,
    titulo: 'Os Infiltrados',
    duracao_minutos: 151,
    ano_lancamento: 2006,
    diretor_id: 8,
    diretor: { _id: 8, nome: 'Martin Scorsese', nacionalidade: 'Americano' },
    atores: [
      { _id: 4, nome: 'Leonardo DiCaprio', data_nascimento: ISODate('1974-11-11') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 24,
    titulo: 'Ilha do Medo',
    duracao_minutos: 138,
    ano_lancamento: 2010,
    diretor_id: 8,
    diretor: { _id: 8, nome: 'Martin Scorsese', nacionalidade: 'Americano' },
    atores: [
      { _id: 4, nome: 'Leonardo DiCaprio', data_nascimento: ISODate('1974-11-11') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 25,
    titulo: 'Star Wars: Uma Nova Esperança',
    duracao_minutos: 121,
    ano_lancamento: 1977,
    diretor_id: 9,
    diretor: { _id: 9, nome: 'George Lucas', nacionalidade: 'Americano' },
    atores: [
      { _id: 23, nome: 'Mark Hamill', data_nascimento: ISODate('1951-09-25') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' },
      { _id: 2, nome: 'Aventura' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 26,
    titulo: 'Star Wars: O Império Contra-Ataca',
    duracao_minutos: 124,
    ano_lancamento: 1980,
    diretor_id: 9,
    diretor: { _id: 9, nome: 'George Lucas', nacionalidade: 'Americano' },
    atores: [
      { _id: 23, nome: 'Mark Hamill', data_nascimento: ISODate('1951-09-25') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' },
      { _id: 2, nome: 'Aventura' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 27,
    titulo: 'Star Wars: O Retorno de Jedi',
    duracao_minutos: 131,
    ano_lancamento: 1983,
    diretor_id: 9,
    diretor: { _id: 9, nome: 'George Lucas', nacionalidade: 'Americano' },
    atores: [
      { _id: 23, nome: 'Mark Hamill', data_nascimento: ISODate('1951-09-25') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' },
      { _id: 2, nome: 'Aventura' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 28,
    titulo: 'Duna',
    duracao_minutos: 155,
    ano_lancamento: 2021,
    diretor_id: 10,
    diretor: { _id: 10, nome: 'Denis Villeneuve', nacionalidade: 'Canadense' },
    atores: [
      { _id: 26, nome: 'Timothée Chalamet', data_nascimento: ISODate('1995-12-27') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 2, nome: 'Aventura' },
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 29,
    titulo: 'A Chegada',
    duracao_minutos: 116,
    ano_lancamento: 2016,
    diretor_id: 10,
    diretor: { _id: 10, nome: 'Denis Villeneuve', nacionalidade: 'Canadense' },
    atores: [
      { _id: 24, nome: 'Amy Adams', data_nascimento: ISODate('1974-08-20') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 30,
    titulo: 'Blade Runner 2049',
    duracao_minutos: 164,
    ano_lancamento: 2017,
    diretor_id: 10,
    diretor: { _id: 10, nome: 'Denis Villeneuve', nacionalidade: 'Canadense' },
    atores: [
      { _id: 25, nome: 'Ryan Gosling', data_nascimento: ISODate('1980-11-12') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 31,
    titulo: 'O Resgate do Soldado Ryan',
    duracao_minutos: 169,
    ano_lancamento: 1998,
    diretor_id: 5,
    diretor: { _id: 5, nome: 'Steven Spielberg', nacionalidade: 'Americano' },
    atores: [
      { _id: 13, nome: 'Tom Hanks', data_nascimento: ISODate('1956-07-09') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' },
      { _id: 4, nome: 'Drama' },
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 32,
    titulo: 'Minority Report',
    duracao_minutos: 145,
    ano_lancamento: 2002,
    diretor_id: 5,
    diretor: { _id: 5, nome: 'Steven Spielberg', nacionalidade: 'Americano' },
    atores: [
      { _id: 12, nome: 'Tom Cruise', data_nascimento: ISODate('1962-07-03') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 33,
    titulo: 'Prenda-me Se For Capaz',
    duracao_minutos: 141,
    ano_lancamento: 2002,
    diretor_id: 5,
    diretor: { _id: 5, nome: 'Steven Spielberg', nacionalidade: 'Americano' },
    atores: [
      { _id: 4, nome: 'Leonardo DiCaprio', data_nascimento: ISODate('1974-11-11') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 34,
    titulo: 'Matrix',
    duracao_minutos: 136,
    ano_lancamento: 1999,
    diretor_id: 11,
    diretor: { _id: 11, nome: 'Lana Wachowski', nacionalidade: 'Americana' },
    atores: [
      { _id: 27, nome: 'Keanu Reeves', data_nascimento: ISODate('1964-09-02') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 35,
    titulo: 'Matrix Reloaded',
    duracao_minutos: 138,
    ano_lancamento: 2003,
    diretor_id: 11,
    diretor: { _id: 11, nome: 'Lana Wachowski', nacionalidade: 'Americana' },
    atores: [
      { _id: 27, nome: 'Keanu Reeves', data_nascimento: ISODate('1964-09-02') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 36,
    titulo: 'Matrix Revolutions',
    duracao_minutos: 129,
    ano_lancamento: 2003,
    diretor_id: 11,
    diretor: { _id: 11, nome: 'Lana Wachowski', nacionalidade: 'Americana' },
    atores: [
      { _id: 27, nome: 'Keanu Reeves', data_nascimento: ISODate('1964-09-02') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 37,
    titulo: 'Forrest Gump',
    duracao_minutos: 142,
    ano_lancamento: 1994,
    diretor_id: 12,
    diretor: { _id: 12, nome: 'Frank Darabont', nacionalidade: 'Francês-Americano' },
    atores: [
      { _id: 13, nome: 'Tom Hanks', data_nascimento: ISODate('1956-07-09') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 38,
    titulo: 'Um Sonho de Liberdade',
    duracao_minutos: 142,
    ano_lancamento: 1994,
    diretor_id: 12,
    diretor: { _id: 12, nome: 'Frank Darabont', nacionalidade: 'Francês-Americano' },
    atores: [
      { _id: 28, nome: 'Tim Robbins', data_nascimento: ISODate('1958-10-16') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 39,
    titulo: 'Milagre na Cela 7',
    duracao_minutos: 132,
    ano_lancamento: 2019,
    diretor_id: 12,
    diretor: { _id: 12, nome: 'Frank Darabont', nacionalidade: 'Francês-Americano' },
    atores: [
      { _id: 29, nome: 'Aras Bulut İynemli', data_nascimento: ISODate('1990-08-25') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 40,
    titulo: 'O Poderoso Chefão',
    duracao_minutos: 175,
    ano_lancamento: 1972,
    diretor_id: 13,
    diretor: { _id: 13, nome: 'Francis Ford Coppola', nacionalidade: 'Americano' },
    atores: [
      { _id: 31, nome: 'Marlon Brando', data_nascimento: ISODate('1924-04-03') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 41,
    titulo: 'O Poderoso Chefão II',
    duracao_minutos: 202,
    ano_lancamento: 1974,
    diretor_id: 13,
    diretor: { _id: 13, nome: 'Francis Ford Coppola', nacionalidade: 'Americano' },
    atores: [
      { _id: 30, nome: 'Al Pacino', data_nascimento: ISODate('1940-04-25') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 42,
    titulo: 'O Poderoso Chefão III',
    duracao_minutos: 162,
    ano_lancamento: 1990,
    diretor_id: 13,
    diretor: { _id: 13, nome: 'Francis Ford Coppola', nacionalidade: 'Americano' },
    atores: [
      { _id: 30, nome: 'Al Pacino', data_nascimento: ISODate('1940-04-25') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 43,
    titulo: 'Coringa',
    duracao_minutos: 122,
    ano_lancamento: 2019,
    diretor_id: 14,
    diretor: { _id: 14, nome: 'Todd Phillips', nacionalidade: 'Americano' },
    atores: [
      { _id: 32, nome: 'Joaquin Phoenix', data_nascimento: ISODate('1974-10-28') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 5, nome: 'Suspense' },
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 44,
    titulo: 'Batman Begins',
    duracao_minutos: 140,
    ano_lancamento: 2005,
    diretor_id: 1,
    diretor: { _id: 1, nome: 'Christopher Nolan', nacionalidade: 'Britânico' },
    atores: [
      { _id: 2, nome: 'Christian Bale', data_nascimento: ISODate('1974-01-30') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' },
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 45,
    titulo: 'O Grande Truque',
    duracao_minutos: 130,
    ano_lancamento: 2006,
    diretor_id: 1,
    diretor: { _id: 1, nome: 'Christopher Nolan', nacionalidade: 'Britânico' },
    atores: [
      { _id: 3, nome: 'Hugh Jackman', data_nascimento: ISODate('1968-10-12') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 46,
    titulo: 'O Irlandês',
    duracao_minutos: 209,
    ano_lancamento: 2019,
    diretor_id: 8,
    diretor: { _id: 8, nome: 'Martin Scorsese', nacionalidade: 'Americano' },
    atores: [
      { _id: 22, nome: 'Robert De Niro', data_nascimento: ISODate('1943-08-17') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 47,
    titulo: 'O Regresso',
    duracao_minutos: 156,
    ano_lancamento: 2015,
    diretor_id: 15,
    diretor: { _id: 15, nome: 'Alejandro González Iñárritu', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 4, nome: 'Leonardo DiCaprio', data_nascimento: ISODate('1974-11-11') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 48,
    titulo: 'A Rede Social',
    duracao_minutos: 120,
    ano_lancamento: 2010,
    diretor_id: 7,
    diretor: { _id: 7, nome: 'David Fincher', nacionalidade: 'Americano' },
    atores: [
      { _id: 21, nome: 'Jesse Eisenberg', data_nascimento: ISODate('1983-10-05') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 49,
    titulo: 'Perdido em Marte',
    duracao_minutos: 144,
    ano_lancamento: 2015,
    diretor_id: 6,
    diretor: { _id: 6, nome: 'Ridley Scott', nacionalidade: 'Britânico' },
    atores: [
      { _id: 16, nome: 'Matt Damon', data_nascimento: ISODate('1970-10-08') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 50,
    titulo: 'O Silêncio dos Inocentes',
    duracao_minutos: 118,
    ano_lancamento: 1991,
    diretor_id: 16,
    diretor: { _id: 16, nome: 'Jonathan Demme', nacionalidade: 'Americano' },
    atores: [
      { _id: 33, nome: 'Jodie Foster', data_nascimento: ISODate('1962-11-19') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' },
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 51,
    titulo: '2001: Uma Odisseia no Espaço',
    duracao_minutos: 149,
    ano_lancamento: 1968,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 12, nome: 'Tom Cruise', data_nascimento: ISODate('1962-07-03') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' },
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 52,
    titulo: 'Laranja Mecânica',
    duracao_minutos: 136,
    ano_lancamento: 1971,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 50, nome: 'Daniel Day-Lewis', data_nascimento: ISODate('1957-04-29') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 53,
    titulo: 'O Iluminado',
    duracao_minutos: 146,
    ano_lancamento: 1980,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 44, nome: 'Anthony Hopkins', data_nascimento: ISODate('1937-12-31') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 54,
    titulo: 'Psicose',
    duracao_minutos: 109,
    ano_lancamento: 1960,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 65, nome: 'Meryl Streep', data_nascimento: ISODate('1949-06-22') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' },
      { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 55,
    titulo: 'Os Pássaros',
    duracao_minutos: 119,
    ano_lancamento: 1963,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 67, nome: 'Nicole Kidman', data_nascimento: ISODate('1967-06-20') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' },
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 56,
    titulo: 'Janela Indiscreta',
    duracao_minutos: 112,
    ano_lancamento: 1954,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 13, nome: 'Tom Hanks', data_nascimento: ISODate('1956-07-09') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' },
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 57,
    titulo: 'Gran Torino',
    duracao_minutos: 116,
    ano_lancamento: 2008,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 19, nome: 'Clint Eastwood', data_nascimento: ISODate('1930-05-31') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 58,
    titulo: 'Sniper Americano',
    duracao_minutos: 132,
    ano_lancamento: 2014,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 35, nome: 'Chris Evans', data_nascimento: ISODate('1981-06-13') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 59,
    titulo: 'Edward Mãos de Tesoura',
    duracao_minutos: 105,
    ano_lancamento: 1990,
    diretor_id: 20,
    diretor: { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano' },
    atores: [
      { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' },
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 60,
    titulo: 'A Noiva Cadáver',
    duracao_minutos: 77,
    ano_lancamento: 2005,
    diretor_id: 20,
    diretor: { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano' },
    atores: [
      { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' },
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 61,
    titulo: 'O Grande Lebowski',
    duracao_minutos: 201,
    ano_lancamento: 1967,
    diretor_id: 47,
    diretor: { _id: 47, nome: 'Edgar Wright', nacionalidade: 'Britânico' },
    atores: [
      { _id: 43, nome: 'Morgan Freeman', data_nascimento: ISODate('1937-06-01') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 62,
    titulo: 'Fargo',
    duracao_minutos: 193,
    ano_lancamento: 2014,
    diretor_id: 23,
    diretor: { _id: 23, nome: 'Paul Thomas Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 99, nome: 'Oscar Isaac', data_nascimento: ISODate('1979-03-09') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 9, nome: 'Biografia' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 63,
    titulo: 'No Country for Old Men',
    duracao_minutos: 170,
    ano_lancamento: 2010,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 53, nome: 'Benedict Cumberbatch', data_nascimento: ISODate('1976-07-19') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 64,
    titulo: 'Onde os Fracos Não Têm Vez',
    duracao_minutos: 187,
    ano_lancamento: 2004,
    diretor_id: 49,
    diretor: { _id: 49, nome: 'Chad Stahelski', nacionalidade: 'Americano' },
    atores: [
      { _id: 61, nome: 'Emma Stone', data_nascimento: ISODate('1988-11-06') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 65,
    titulo: 'A Grande Aposta',
    duracao_minutos: 189,
    ano_lancamento: 2020,
    diretor_id: 50,
    diretor: { _id: 50, nome: 'James Wan', nacionalidade: 'Australiano' },
    atores: [
      { _id: 85, nome: 'Noah Schnapp', data_nascimento: ISODate('2004-10-03') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 66,
    titulo: 'Vice',
    duracao_minutos: 146,
    ano_lancamento: 1972,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 58, nome: 'Lupita Nyong\'o', data_nascimento: ISODate('1983-03-01') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 4, nome: 'Drama' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 67,
    titulo: 'A Origem do Planeta dos Macacos',
    duracao_minutos: 156,
    ano_lancamento: 2002,
    diretor_id: 50,
    diretor: { _id: 50, nome: 'James Wan', nacionalidade: 'Australiano' },
    atores: [
      { _id: 36, nome: 'Robert Downey Jr.', data_nascimento: ISODate('1965-04-04') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 68,
    titulo: 'Planeta dos Macacos: O Confronto',
    duracao_minutos: 147,
    ano_lancamento: 2004,
    diretor_id: 38,
    diretor: { _id: 38, nome: 'Ari Aster', nacionalidade: 'Americano' },
    atores: [
      { _id: 57, nome: 'Chiwetel Ejiofor', data_nascimento: ISODate('1977-07-10') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 69,
    titulo: 'Planeta dos Macacos: A Guerra',
    duracao_minutos: 190,
    ano_lancamento: 2003,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 77, nome: 'Rupert Grint', data_nascimento: ISODate('1988-08-24') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 70,
    titulo: 'Mad Max: Estrada da Fúria',
    duracao_minutos: 172,
    ano_lancamento: 2005,
    diretor_id: 20,
    diretor: { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano' },
    atores: [
      { _id: 99, nome: 'Oscar Isaac', data_nascimento: ISODate('1979-03-09') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 71,
    titulo: 'John Wick',
    duracao_minutos: 108,
    ano_lancamento: 2004,
    diretor_id: 32,
    diretor: { _id: 32, nome: 'Pedro Almodóvar', nacionalidade: 'Espanhol' },
    atores: [
      { _id: 70, nome: 'Gal Gadot', data_nascimento: ISODate('1985-04-30') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 8, nome: 'Crime' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 72,
    titulo: 'John Wick: Um Novo Dia para Matar',
    duracao_minutos: 191,
    ano_lancamento: 1985,
    diretor_id: 28,
    diretor: { _id: 28, nome: 'Bong Joon-ho', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 46, nome: 'Jake Gyllenhaal', data_nascimento: ISODate('1980-12-19') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 73,
    titulo: 'John Wick: Parabellum',
    duracao_minutos: 134,
    ano_lancamento: 2004,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 85, nome: 'Noah Schnapp', data_nascimento: ISODate('2004-10-03') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 74,
    titulo: 'John Wick 4',
    duracao_minutos: 165,
    ano_lancamento: 2008,
    diretor_id: 42,
    diretor: { _id: 42, nome: 'Zack Snyder', nacionalidade: 'Americano' },
    atores: [
      { _id: 87, nome: 'Millie Bobby Brown', data_nascimento: ISODate('2004-02-19') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 75,
    titulo: 'Deadpool',
    duracao_minutos: 185,
    ano_lancamento: 1960,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 71, nome: 'Zendaya', data_nascimento: ISODate('1996-09-01') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 76,
    titulo: 'Deadpool 2',
    duracao_minutos: 168,
    ano_lancamento: 2018,
    diretor_id: 40,
    diretor: { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano' },
    atores: [
      { _id: 60, nome: 'Octavia Spencer', data_nascimento: ISODate('1970-05-25') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 77,
    titulo: 'Logan',
    duracao_minutos: 179,
    ano_lancamento: 1967,
    diretor_id: 35,
    diretor: { _id: 35, nome: 'Damien Chazelle', nacionalidade: 'Americano' },
    atores: [
      { _id: 98, nome: 'John Cena', data_nascimento: ISODate('1977-04-23') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 78,
    titulo: 'X-Men: Primeira Classe',
    duracao_minutos: 198,
    ano_lancamento: 1987,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 43, nome: 'Morgan Freeman', data_nascimento: ISODate('1937-06-01') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 79,
    titulo: 'X-Men: Dias de Um Futuro Esquecido',
    duracao_minutos: 126,
    ano_lancamento: 2019,
    diretor_id: 46,
    diretor: { _id: 46, nome: 'Taika Waititi', nacionalidade: 'Neozelandês' },
    atores: [
      { _id: 95, nome: 'Ludacris', data_nascimento: ISODate('1977-09-11') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 80,
    titulo: 'Vingadores',
    duracao_minutos: 152,
    ano_lancamento: 2016,
    diretor_id: 31,
    diretor: { _id: 31, nome: 'Akira Kurosawa', nacionalidade: 'Japonês' },
    atores: [
      { _id: 80, nome: 'Andrew Garfield', data_nascimento: ISODate('1983-08-20') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 81,
    titulo: 'Vingadores: Era de Ultron',
    duracao_minutos: 196,
    ano_lancamento: 1996,
    diretor_id: 35,
    diretor: { _id: 35, nome: 'Damien Chazelle', nacionalidade: 'Americano' },
    atores: [
      { _id: 51, nome: 'Michael Fassbender', data_nascimento: ISODate('1977-04-02') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 82,
    titulo: 'Vingadores: Guerra Infinita',
    duracao_minutos: 156,
    ano_lancamento: 1964,
    diretor_id: 48,
    diretor: { _id: 48, nome: 'Christopher McQuarrie', nacionalidade: 'Americano' },
    atores: [
      { _id: 53, nome: 'Benedict Cumberbatch', data_nascimento: ISODate('1976-07-19') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 83,
    titulo: 'Vingadores: Ultimato',
    duracao_minutos: 150,
    ano_lancamento: 1984,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 65, nome: 'Meryl Streep', data_nascimento: ISODate('1949-06-22') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 84,
    titulo: 'Capitão América: O Primeiro Vingador',
    duracao_minutos: 126,
    ano_lancamento: 2018,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 95, nome: 'Ludacris', data_nascimento: ISODate('1977-09-11') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 85,
    titulo: 'Capitão América: O Soldado Invernal',
    duracao_minutos: 118,
    ano_lancamento: 2016,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 39, nome: 'Jeremy Renner', data_nascimento: ISODate('1971-01-07') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 5, nome: 'Suspense' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 86,
    titulo: 'Capitão América: Guerra Civil',
    duracao_minutos: 137,
    ano_lancamento: 1977,
    diretor_id: 38,
    diretor: { _id: 38, nome: 'Ari Aster', nacionalidade: 'Americano' },
    atores: [
      { _id: 74, nome: 'Saoirse Ronan', data_nascimento: ISODate('1994-04-12') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 87,
    titulo: 'Homem de Ferro',
    duracao_minutos: 151,
    ano_lancamento: 2022,
    diretor_id: 37,
    diretor: { _id: 37, nome: 'Greta Gerwig', nacionalidade: 'Americana' },
    atores: [
      { _id: 74, nome: 'Saoirse Ronan', data_nascimento: ISODate('1994-04-12') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 88,
    titulo: 'Homem de Ferro 2',
    duracao_minutos: 193,
    ano_lancamento: 1980,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 99, nome: 'Oscar Isaac', data_nascimento: ISODate('1979-03-09') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 89,
    titulo: 'Homem de Ferro 3',
    duracao_minutos: 151,
    ano_lancamento: 1962,
    diretor_id: 26,
    diretor: { _id: 26, nome: 'Guy Ritchie', nacionalidade: 'Britânico' },
    atores: [
      { _id: 61, nome: 'Emma Stone', data_nascimento: ISODate('1988-11-06') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 90,
    titulo: 'Thor',
    duracao_minutos: 115,
    ano_lancamento: 2006,
    diretor_id: 34,
    diretor: { _id: 34, nome: 'Alfonso Cuarón', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 58, nome: 'Lupita Nyong\'o', data_nascimento: ISODate('1983-03-01') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 91,
    titulo: 'Thor: O Mundo Sombrio',
    duracao_minutos: 147,
    ano_lancamento: 1967,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 56, nome: 'Idris Elba', data_nascimento: ISODate('1972-09-06') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 92,
    titulo: 'Thor: Ragnarok',
    duracao_minutos: 103,
    ano_lancamento: 1971,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 84, nome: 'Asa Butterfield', data_nascimento: ISODate('1997-04-01') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 93,
    titulo: 'Guardiões da Galáxia',
    duracao_minutos: 100,
    ano_lancamento: 2000,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 73, nome: 'Anya Taylor-Joy', data_nascimento: ISODate('1996-04-16') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 1, nome: 'Ação' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 94,
    titulo: 'Guardiões da Galáxia Vol. 2',
    duracao_minutos: 194,
    ano_lancamento: 2014,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 95,
    titulo: 'Doutor Estranho',
    duracao_minutos: 196,
    ano_lancamento: 2000,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 93, nome: 'Jordana Brewster', data_nascimento: ISODate('1980-04-26') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 4, nome: 'Drama' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 96,
    titulo: 'Pantera Negra',
    duracao_minutos: 110,
    ano_lancamento: 1969,
    diretor_id: 40,
    diretor: { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano' },
    atores: [
      { _id: 68, nome: 'Charlize Theron', data_nascimento: ISODate('1975-08-07') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 97,
    titulo: 'Homem-Aranha: De Volta ao Lar',
    duracao_minutos: 90,
    ano_lancamento: 2016,
    diretor_id: 21,
    diretor: { _id: 21, nome: 'Wes Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 92, nome: 'Michelle Rodriguez', data_nascimento: ISODate('1978-07-12') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 98,
    titulo: 'Homem-Aranha: Longe de Casa',
    duracao_minutos: 153,
    ano_lancamento: 1996,
    diretor_id: 50,
    diretor: { _id: 50, nome: 'James Wan', nacionalidade: 'Australiano' },
    atores: [
      { _id: 67, nome: 'Nicole Kidman', data_nascimento: ISODate('1967-06-20') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 99,
    titulo: 'Homem-Aranha: Sem Volta para Casa',
    duracao_minutos: 154,
    ano_lancamento: 2015,
    diretor_id: 42,
    diretor: { _id: 42, nome: 'Zack Snyder', nacionalidade: 'Americano' },
    atores: [
      { _id: 61, nome: 'Emma Stone', data_nascimento: ISODate('1988-11-06') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 100,
    titulo: 'Batman vs Superman',
    duracao_minutos: 204,
    ano_lancamento: 1982,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 75, nome: 'Emma Watson', data_nascimento: ISODate('1990-04-15') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 101,
    titulo: 'Liga da Justiça',
    duracao_minutos: 142,
    ano_lancamento: 1989,
    diretor_id: 36,
    diretor: { _id: 36, nome: 'Jordan Peele', nacionalidade: 'Americano' },
    atores: [
      { _id: 91, nome: 'Paul Walker', data_nascimento: ISODate('1973-09-12') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 102,
    titulo: 'Mulher-Maravilha',
    duracao_minutos: 155,
    ano_lancamento: 2018,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 53, nome: 'Benedict Cumberbatch', data_nascimento: ISODate('1976-07-19') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 9, nome: 'Biografia' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 103,
    titulo: 'Mulher-Maravilha 1984',
    duracao_minutos: 146,
    ano_lancamento: 2011,
    diretor_id: 44,
    diretor: { _id: 44, nome: 'Patty Jenkins', nacionalidade: 'Americana' },
    atores: [
      { _id: 74, nome: 'Saoirse Ronan', data_nascimento: ISODate('1994-04-12') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 104,
    titulo: 'Aquaman',
    duracao_minutos: 113,
    ano_lancamento: 2022,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 38, nome: 'Mark Ruffalo', data_nascimento: ISODate('1967-11-22') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 8, nome: 'Crime' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 105,
    titulo: 'Shazam!',
    duracao_minutos: 144,
    ano_lancamento: 2018,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 41, nome: 'Denzel Washington', data_nascimento: ISODate('1954-12-28') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 5, nome: 'Suspense' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 106,
    titulo: 'Velozes e Furiosos',
    duracao_minutos: 123,
    ano_lancamento: 2011,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 40, nome: 'Samuel L. Jackson', data_nascimento: ISODate('1948-12-21') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 107,
    titulo: 'Velozes e Furiosos 2',
    duracao_minutos: 130,
    ano_lancamento: 2004,
    diretor_id: 20,
    diretor: { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano' },
    atores: [
      { _id: 61, nome: 'Emma Stone', data_nascimento: ISODate('1988-11-06') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 108,
    titulo: 'Velozes e Furiosos: Desafio em Tóquio',
    duracao_minutos: 188,
    ano_lancamento: 2000,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 62, nome: 'Jennifer Lawrence', data_nascimento: ISODate('1990-08-15') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 109,
    titulo: 'Velozes e Furiosos 4',
    duracao_minutos: 196,
    ano_lancamento: 2024,
    diretor_id: 26,
    diretor: { _id: 26, nome: 'Guy Ritchie', nacionalidade: 'Britânico' },
    atores: [
      { _id: 56, nome: 'Idris Elba', data_nascimento: ISODate('1972-09-06') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 110,
    titulo: 'Velozes e Furiosos 5: Operação Rio',
    duracao_minutos: 147,
    ano_lancamento: 2011,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 82, nome: 'Miles Teller', data_nascimento: ISODate('1987-02-20') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 111,
    titulo: 'Velozes e Furiosos 6',
    duracao_minutos: 100,
    ano_lancamento: 1977,
    diretor_id: 32,
    diretor: { _id: 32, nome: 'Pedro Almodóvar', nacionalidade: 'Espanhol' },
    atores: [
      { _id: 96, nome: 'Sung Kang', data_nascimento: ISODate('1972-04-08') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 112,
    titulo: 'Velozes e Furiosos 7',
    duracao_minutos: 186,
    ano_lancamento: 2001,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 50, nome: 'Daniel Day-Lewis', data_nascimento: ISODate('1957-04-29') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 113,
    titulo: 'Velozes e Furiosos 8',
    duracao_minutos: 173,
    ano_lancamento: 1980,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 52, nome: 'James McAvoy', data_nascimento: ISODate('1979-04-21') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 114,
    titulo: 'Transformers',
    duracao_minutos: 90,
    ano_lancamento: 2012,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 48, nome: 'Hugh Grant', data_nascimento: ISODate('1960-09-09') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 115,
    titulo: 'Transformers: A Vingança dos Derrotados',
    duracao_minutos: 153,
    ano_lancamento: 1971,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 42, nome: 'Will Smith', data_nascimento: ISODate('1968-09-25') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 7, nome: 'Fantasia' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 116,
    titulo: 'Transformers: O Lado Oculto da Lua',
    duracao_minutos: 144,
    ano_lancamento: 2011,
    diretor_id: 38,
    diretor: { _id: 38, nome: 'Ari Aster', nacionalidade: 'Americano' },
    atores: [
      { _id: 43, nome: 'Morgan Freeman', data_nascimento: ISODate('1937-06-01') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 117,
    titulo: 'Piratas do Caribe: A Maldição do Pérola Negra',
    duracao_minutos: 186,
    ano_lancamento: 1962,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 64, nome: 'Anne Hathaway', data_nascimento: ISODate('1982-11-12') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 11, nome: 'Mistério' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 118,
    titulo: 'Piratas do Caribe: O Baú da Morte',
    duracao_minutos: 105,
    ano_lancamento: 2016,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 50, nome: 'Daniel Day-Lewis', data_nascimento: ISODate('1957-04-29') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 119,
    titulo: 'Piratas do Caribe: No Fim do Mundo',
    duracao_minutos: 120,
    ano_lancamento: 1975,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 57, nome: 'Chiwetel Ejiofor', data_nascimento: ISODate('1977-07-10') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 5, nome: 'Suspense' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 120,
    titulo: 'Harry Potter e a Pedra Filosofal',
    duracao_minutos: 197,
    ano_lancamento: 1969,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 60, nome: 'Octavia Spencer', data_nascimento: ISODate('1970-05-25') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 121,
    titulo: 'Harry Potter e a Câmara Secreta',
    duracao_minutos: 92,
    ano_lancamento: 1997,
    diretor_id: 35,
    diretor: { _id: 35, nome: 'Damien Chazelle', nacionalidade: 'Americano' },
    atores: [
      { _id: 51, nome: 'Michael Fassbender', data_nascimento: ISODate('1977-04-02') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 8, nome: 'Crime' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 122,
    titulo: 'Harry Potter e o Prisioneiro de Azkaban',
    duracao_minutos: 169,
    ano_lancamento: 1962,
    diretor_id: 21,
    diretor: { _id: 21, nome: 'Wes Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 46, nome: 'Jake Gyllenhaal', data_nascimento: ISODate('1980-12-19') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 10, nome: 'Guerra' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 123,
    titulo: 'Harry Potter e o Cálice de Fogo',
    duracao_minutos: 163,
    ano_lancamento: 1967,
    diretor_id: 20,
    diretor: { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano' },
    atores: [
      { _id: 58, nome: 'Lupita Nyong\'o', data_nascimento: ISODate('1983-03-01') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 124,
    titulo: 'Harry Potter e a Ordem da Fênix',
    duracao_minutos: 171,
    ano_lancamento: 1961,
    diretor_id: 23,
    diretor: { _id: 23, nome: 'Paul Thomas Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 67, nome: 'Nicole Kidman', data_nascimento: ISODate('1967-06-20') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 125,
    titulo: 'Harry Potter e o Enigma do Príncipe',
    duracao_minutos: 104,
    ano_lancamento: 1977,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 99, nome: 'Oscar Isaac', data_nascimento: ISODate('1979-03-09') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 126,
    titulo: 'Harry Potter e as Relíquias da Morte - Parte 1',
    duracao_minutos: 144,
    ano_lancamento: 2012,
    diretor_id: 43,
    diretor: { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano' },
    atores: [
      { _id: 47, nome: 'Ryan Reynolds', data_nascimento: ISODate('1976-10-23') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 5, nome: 'Suspense' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 127,
    titulo: 'Harry Potter e as Relíquias da Morte - Parte 2',
    duracao_minutos: 116,
    ano_lancamento: 1993,
    diretor_id: 21,
    diretor: { _id: 21, nome: 'Wes Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 88, nome: 'Dwayne Johnson', data_nascimento: ISODate('1972-05-02') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 128,
    titulo: 'O Hobbit: Uma Jornada Inesperada',
    duracao_minutos: 115,
    ano_lancamento: 2019,
    diretor_id: 37,
    diretor: { _id: 37, nome: 'Greta Gerwig', nacionalidade: 'Americana' },
    atores: [
      { _id: 64, nome: 'Anne Hathaway', data_nascimento: ISODate('1982-11-12') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 129,
    titulo: 'O Hobbit: A Desolação de Smaug',
    duracao_minutos: 208,
    ano_lancamento: 1993,
    diretor_id: 31,
    diretor: { _id: 31, nome: 'Akira Kurosawa', nacionalidade: 'Japonês' },
    atores: [
      { _id: 81, nome: 'Zac Efron', data_nascimento: ISODate('1987-10-18') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 130,
    titulo: 'O Hobbit: A Batalha dos Cinco Exércitos',
    duracao_minutos: 174,
    ano_lancamento: 2018,
    diretor_id: 42,
    diretor: { _id: 42, nome: 'Zack Snyder', nacionalidade: 'Americano' },
    atores: [
      { _id: 67, nome: 'Nicole Kidman', data_nascimento: ISODate('1967-06-20') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 7, nome: 'Fantasia' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 131,
    titulo: 'Jogos Vorazes',
    duracao_minutos: 141,
    ano_lancamento: 1993,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 53, nome: 'Benedict Cumberbatch', data_nascimento: ISODate('1976-07-19') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 9, nome: 'Biografia' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 132,
    titulo: 'Jogos Vorazes: Em Chamas',
    duracao_minutos: 135,
    ano_lancamento: 1960,
    diretor_id: 47,
    diretor: { _id: 47, nome: 'Edgar Wright', nacionalidade: 'Britânico' },
    atores: [
      { _id: 82, nome: 'Miles Teller', data_nascimento: ISODate('1987-02-20') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 6, nome: 'Terror' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 133,
    titulo: 'Jogos Vorazes: A Esperança - Parte 1',
    duracao_minutos: 112,
    ano_lancamento: 1979,
    diretor_id: 47,
    diretor: { _id: 47, nome: 'Edgar Wright', nacionalidade: 'Britânico' },
    atores: [
      { _id: 87, nome: 'Millie Bobby Brown', data_nascimento: ISODate('2004-02-19') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 134,
    titulo: 'Jogos Vorazes: A Esperança - Parte 2',
    duracao_minutos: 133,
    ano_lancamento: 2005,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 55, nome: 'Cillian Murphy', data_nascimento: ISODate('1976-05-25') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 2, nome: 'Aventura' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 135,
    titulo: 'Divergente',
    duracao_minutos: 144,
    ano_lancamento: 1968,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 73, nome: 'Anya Taylor-Joy', data_nascimento: ISODate('1996-04-16') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 8, nome: 'Crime' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 136,
    titulo: 'Insurgente',
    duracao_minutos: 176,
    ano_lancamento: 1983,
    diretor_id: 31,
    diretor: { _id: 31, nome: 'Akira Kurosawa', nacionalidade: 'Japonês' },
    atores: [
      { _id: 90, nome: 'Vin Diesel', data_nascimento: ISODate('1967-07-18') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 137,
    titulo: 'Crepúsculo',
    duracao_minutos: 159,
    ano_lancamento: 1995,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 41, nome: 'Denzel Washington', data_nascimento: ISODate('1954-12-28') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 138,
    titulo: 'Lua Nova',
    duracao_minutos: 98,
    ano_lancamento: 1985,
    diretor_id: 38,
    diretor: { _id: 38, nome: 'Ari Aster', nacionalidade: 'Americano' },
    atores: [
      { _id: 39, nome: 'Jeremy Renner', data_nascimento: ISODate('1971-01-07') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 5, nome: 'Suspense' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 139,
    titulo: 'Eclipse',
    duracao_minutos: 109,
    ano_lancamento: 2008,
    diretor_id: 50,
    diretor: { _id: 50, nome: 'James Wan', nacionalidade: 'Australiano' },
    atores: [
      { _id: 51, nome: 'Michael Fassbender', data_nascimento: ISODate('1977-04-02') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 140,
    titulo: 'Amanhecer - Parte 1',
    duracao_minutos: 161,
    ano_lancamento: 2014,
    diretor_id: 49,
    diretor: { _id: 49, nome: 'Chad Stahelski', nacionalidade: 'Americano' },
    atores: [
      { _id: 91, nome: 'Paul Walker', data_nascimento: ISODate('1973-09-12') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 141,
    titulo: 'Amanhecer - Parte 2',
    duracao_minutos: 208,
    ano_lancamento: 1965,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 53, nome: 'Benedict Cumberbatch', data_nascimento: ISODate('1976-07-19') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 6, nome: 'Terror' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 142,
    titulo: 'Percy Jackson e o Ladrão de Raios',
    duracao_minutos: 161,
    ano_lancamento: 2021,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 90, nome: 'Vin Diesel', data_nascimento: ISODate('1967-07-18') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 143,
    titulo: 'As Crônicas de Nárnia: O Leão, a Feiticeira e o Guarda-Roupa',
    duracao_minutos: 188,
    ano_lancamento: 1961,
    diretor_id: 33,
    diretor: { _id: 33, nome: 'Guillermo del Toro', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 41, nome: 'Denzel Washington', data_nascimento: ISODate('1954-12-28') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 2, nome: 'Aventura' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 144,
    titulo: 'Alice no País das Maravilhas',
    duracao_minutos: 161,
    ano_lancamento: 1975,
    diretor_id: 43,
    diretor: { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano' },
    atores: [
      { _id: 66, nome: 'Cate Blanchett', data_nascimento: ISODate('1969-05-14') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 145,
    titulo: 'Alice Através do Espelho',
    duracao_minutos: 141,
    ano_lancamento: 1968,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 37, nome: 'Chris Hemsworth', data_nascimento: ISODate('1983-08-11') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 7, nome: 'Fantasia' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 146,
    titulo: 'Malévola',
    duracao_minutos: 202,
    ano_lancamento: 1985,
    diretor_id: 31,
    diretor: { _id: 31, nome: 'Akira Kurosawa', nacionalidade: 'Japonês' },
    atores: [
      { _id: 74, nome: 'Saoirse Ronan', data_nascimento: ISODate('1994-04-12') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 147,
    titulo: 'A Bela e a Fera',
    duracao_minutos: 210,
    ano_lancamento: 1991,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 58, nome: 'Lupita Nyong\'o', data_nascimento: ISODate('1983-03-01') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 148,
    titulo: 'Aladdin',
    duracao_minutos: 198,
    ano_lancamento: 2017,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 57, nome: 'Chiwetel Ejiofor', data_nascimento: ISODate('1977-07-10') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 149,
    titulo: 'O Rei Leão',
    duracao_minutos: 155,
    ano_lancamento: 2018,
    diretor_id: 30,
    diretor: { _id: 30, nome: 'Hayao Miyazaki', nacionalidade: 'Japonês' },
    atores: [
      { _id: 41, nome: 'Denzel Washington', data_nascimento: ISODate('1954-12-28') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 7, nome: 'Fantasia' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 150,
    titulo: 'Mulan',
    duracao_minutos: 178,
    ano_lancamento: 2000,
    diretor_id: 20,
    diretor: { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano' },
    atores: [
      { _id: 87, nome: 'Millie Bobby Brown', data_nascimento: ISODate('2004-02-19') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 151,
    titulo: 'Moana',
    duracao_minutos: 146,
    ano_lancamento: 1970,
    diretor_id: 36,
    diretor: { _id: 36, nome: 'Jordan Peele', nacionalidade: 'Americano' },
    atores: [
      { _id: 52, nome: 'James McAvoy', data_nascimento: ISODate('1979-04-21') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 152,
    titulo: 'Frozen',
    duracao_minutos: 203,
    ano_lancamento: 1974,
    diretor_id: 43,
    diretor: { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano' },
    atores: [
      { _id: 75, nome: 'Emma Watson', data_nascimento: ISODate('1990-04-15') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 153,
    titulo: 'Frozen 2',
    duracao_minutos: 178,
    ano_lancamento: 1991,
    diretor_id: 47,
    diretor: { _id: 47, nome: 'Edgar Wright', nacionalidade: 'Britânico' },
    atores: [
      { _id: 37, nome: 'Chris Hemsworth', data_nascimento: ISODate('1983-08-11') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 4, nome: 'Drama' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 154,
    titulo: 'Encanto',
    duracao_minutos: 100,
    ano_lancamento: 2007,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 71, nome: 'Zendaya', data_nascimento: ISODate('1996-09-01') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 2, nome: 'Aventura' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 155,
    titulo: 'Coco',
    duracao_minutos: 183,
    ano_lancamento: 1974,
    diretor_id: 23,
    diretor: { _id: 23, nome: 'Paul Thomas Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 48, nome: 'Hugh Grant', data_nascimento: ISODate('1960-09-09') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 156,
    titulo: 'Up: Altas Aventuras',
    duracao_minutos: 178,
    ano_lancamento: 2019,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 46, nome: 'Jake Gyllenhaal', data_nascimento: ISODate('1980-12-19') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 157,
    titulo: 'Wall-E',
    duracao_minutos: 201,
    ano_lancamento: 2006,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 84, nome: 'Asa Butterfield', data_nascimento: ISODate('1997-04-01') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 158,
    titulo: 'Ratatouille',
    duracao_minutos: 141,
    ano_lancamento: 1967,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 34, nome: 'Scarlett Johansson', data_nascimento: ISODate('1984-11-22') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 8, nome: 'Crime' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 159,
    titulo: 'Os Incríveis',
    duracao_minutos: 185,
    ano_lancamento: 1963,
    diretor_id: 32,
    diretor: { _id: 32, nome: 'Pedro Almodóvar', nacionalidade: 'Espanhol' },
    atores: [
      { _id: 87, nome: 'Millie Bobby Brown', data_nascimento: ISODate('2004-02-19') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 160,
    titulo: 'Os Incríveis 2',
    duracao_minutos: 121,
    ano_lancamento: 2012,
    diretor_id: 21,
    diretor: { _id: 21, nome: 'Wes Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 77, nome: 'Rupert Grint', data_nascimento: ISODate('1988-08-24') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 161,
    titulo: 'Procurando Nemo',
    duracao_minutos: 176,
    ano_lancamento: 2003,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 48, nome: 'Hugh Grant', data_nascimento: ISODate('1960-09-09') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 162,
    titulo: 'Procurando Dory',
    duracao_minutos: 198,
    ano_lancamento: 2006,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 36, nome: 'Robert Downey Jr.', data_nascimento: ISODate('1965-04-04') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 163,
    titulo: 'Toy Story',
    duracao_minutos: 145,
    ano_lancamento: 1971,
    diretor_id: 36,
    diretor: { _id: 36, nome: 'Jordan Peele', nacionalidade: 'Americano' },
    atores: [
      { _id: 92, nome: 'Michelle Rodriguez', data_nascimento: ISODate('1978-07-12') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 164,
    titulo: 'Toy Story 2',
    duracao_minutos: 163,
    ano_lancamento: 1972,
    diretor_id: 43,
    diretor: { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano' },
    atores: [
      { _id: 69, nome: 'Margot Robbie', data_nascimento: ISODate('1990-07-02') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 165,
    titulo: 'Toy Story 3',
    duracao_minutos: 145,
    ano_lancamento: 2010,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 51, nome: 'Michael Fassbender', data_nascimento: ISODate('1977-04-02') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 9, nome: 'Biografia' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 166,
    titulo: 'Toy Story 4',
    duracao_minutos: 210,
    ano_lancamento: 1965,
    diretor_id: 33,
    diretor: { _id: 33, nome: 'Guillermo del Toro', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 72, nome: 'Florence Pugh', data_nascimento: ISODate('1996-01-03') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 11, nome: 'Mistério' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 167,
    titulo: 'Monstros S.A.',
    duracao_minutos: 199,
    ano_lancamento: 2003,
    diretor_id: 40,
    diretor: { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano' },
    atores: [
      { _id: 75, nome: 'Emma Watson', data_nascimento: ISODate('1990-04-15') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 1, nome: 'Ação' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 168,
    titulo: 'Monstros Universidade',
    duracao_minutos: 127,
    ano_lancamento: 2016,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 89, nome: 'Jason Statham', data_nascimento: ISODate('1967-07-26') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 169,
    titulo: 'Carros',
    duracao_minutos: 194,
    ano_lancamento: 1961,
    diretor_id: 36,
    diretor: { _id: 36, nome: 'Jordan Peele', nacionalidade: 'Americano' },
    atores: [
      { _id: 57, nome: 'Chiwetel Ejiofor', data_nascimento: ISODate('1977-07-10') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 170,
    titulo: 'Carros 2',
    duracao_minutos: 160,
    ano_lancamento: 2008,
    diretor_id: 20,
    diretor: { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano' },
    atores: [
      { _id: 67, nome: 'Nicole Kidman', data_nascimento: ISODate('1967-06-20') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 171,
    titulo: 'Carros 3',
    duracao_minutos: 139,
    ano_lancamento: 1980,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 93, nome: 'Jordana Brewster', data_nascimento: ISODate('1980-04-26') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 5, nome: 'Suspense' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 172,
    titulo: 'Gravidade',
    duracao_minutos: 189,
    ano_lancamento: 1975,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 48, nome: 'Hugh Grant', data_nascimento: ISODate('1960-09-09') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 173,
    titulo: 'O Primeiro Homem',
    duracao_minutos: 165,
    ano_lancamento: 2014,
    diretor_id: 50,
    diretor: { _id: 50, nome: 'James Wan', nacionalidade: 'Australiano' },
    atores: [
      { _id: 60, nome: 'Octavia Spencer', data_nascimento: ISODate('1970-05-25') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 174,
    titulo: 'Apollo 13',
    duracao_minutos: 178,
    ano_lancamento: 1986,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 92, nome: 'Michelle Rodriguez', data_nascimento: ISODate('1978-07-12') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 175,
    titulo: 'Armageddon',
    duracao_minutos: 141,
    ano_lancamento: 2009,
    diretor_id: 30,
    diretor: { _id: 30, nome: 'Hayao Miyazaki', nacionalidade: 'Japonês' },
    atores: [
      { _id: 55, nome: 'Cillian Murphy', data_nascimento: ISODate('1976-05-25') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 176,
    titulo: 'Deep Impact',
    duracao_minutos: 107,
    ano_lancamento: 2023,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 177,
    titulo: 'Contato',
    duracao_minutos: 118,
    ano_lancamento: 2024,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 76, nome: 'Daniel Radcliffe', data_nascimento: ISODate('1989-07-23') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 178,
    titulo: 'Arrival',
    duracao_minutos: 198,
    ano_lancamento: 1999,
    diretor_id: 46,
    diretor: { _id: 46, nome: 'Taika Waititi', nacionalidade: 'Neozelandês' },
    atores: [
      { _id: 73, nome: 'Anya Taylor-Joy', data_nascimento: ISODate('1996-04-16') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 179,
    titulo: 'Ex Machina',
    duracao_minutos: 141,
    ano_lancamento: 1968,
    diretor_id: 46,
    diretor: { _id: 46, nome: 'Taika Waititi', nacionalidade: 'Neozelandês' },
    atores: [
      { _id: 71, nome: 'Zendaya', data_nascimento: ISODate('1996-09-01') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 180,
    titulo: 'Her',
    duracao_minutos: 206,
    ano_lancamento: 1974,
    diretor_id: 26,
    diretor: { _id: 26, nome: 'Guy Ritchie', nacionalidade: 'Britânico' },
    atores: [
      { _id: 71, nome: 'Zendaya', data_nascimento: ISODate('1996-09-01') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 181,
    titulo: 'O Quinto Elemento',
    duracao_minutos: 93,
    ano_lancamento: 2002,
    diretor_id: 34,
    diretor: { _id: 34, nome: 'Alfonso Cuarón', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 74, nome: 'Saoirse Ronan', data_nascimento: ISODate('1994-04-12') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 182,
    titulo: 'Matrix Resurrections',
    duracao_minutos: 189,
    ano_lancamento: 2006,
    diretor_id: 46,
    diretor: { _id: 46, nome: 'Taika Waititi', nacionalidade: 'Neozelandês' },
    atores: [
      { _id: 66, nome: 'Cate Blanchett', data_nascimento: ISODate('1969-05-14') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 183,
    titulo: 'V de Vingança',
    duracao_minutos: 194,
    ano_lancamento: 2018,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 70, nome: 'Gal Gadot', data_nascimento: ISODate('1985-04-30') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 5, nome: 'Suspense' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 184,
    titulo: 'Watchmen',
    duracao_minutos: 143,
    ano_lancamento: 2015,
    diretor_id: 32,
    diretor: { _id: 32, nome: 'Pedro Almodóvar', nacionalidade: 'Espanhol' },
    atores: [
      { _id: 49, nome: 'Colin Firth', data_nascimento: ISODate('1960-09-10') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 185,
    titulo: '300',
    duracao_minutos: 121,
    ano_lancamento: 2003,
    diretor_id: 30,
    diretor: { _id: 30, nome: 'Hayao Miyazaki', nacionalidade: 'Japonês' },
    atores: [
      { _id: 51, nome: 'Michael Fassbender', data_nascimento: ISODate('1977-04-02') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 186,
    titulo: '300: A Ascensão do Império',
    duracao_minutos: 135,
    ano_lancamento: 1998,
    diretor_id: 37,
    diretor: { _id: 37, nome: 'Greta Gerwig', nacionalidade: 'Americana' },
    atores: [
      { _id: 67, nome: 'Nicole Kidman', data_nascimento: ISODate('1967-06-20') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 10, nome: 'Guerra' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 187,
    titulo: 'Troy',
    duracao_minutos: 175,
    ano_lancamento: 2017,
    diretor_id: 38,
    diretor: { _id: 38, nome: 'Ari Aster', nacionalidade: 'Americano' },
    atores: [
      { _id: 41, nome: 'Denzel Washington', data_nascimento: ISODate('1954-12-28') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 188,
    titulo: 'Alexandre',
    duracao_minutos: 152,
    ano_lancamento: 1992,
    diretor_id: 42,
    diretor: { _id: 42, nome: 'Zack Snyder', nacionalidade: 'Americano' },
    atores: [
      { _id: 80, nome: 'Andrew Garfield', data_nascimento: ISODate('1983-08-20') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 8, nome: 'Crime' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 189,
    titulo: 'Ben-Hur',
    duracao_minutos: 189,
    ano_lancamento: 2018,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 61, nome: 'Emma Stone', data_nascimento: ISODate('1988-11-06') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 190,
    titulo: 'Spartacus',
    duracao_minutos: 100,
    ano_lancamento: 1996,
    diretor_id: 42,
    diretor: { _id: 42, nome: 'Zack Snyder', nacionalidade: 'Americano' },
    atores: [
      { _id: 96, nome: 'Sung Kang', data_nascimento: ISODate('1972-04-08') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 191,
    titulo: 'Braveheart',
    duracao_minutos: 122,
    ano_lancamento: 1987,
    diretor_id: 36,
    diretor: { _id: 36, nome: 'Jordan Peele', nacionalidade: 'Americano' },
    atores: [
      { _id: 39, nome: 'Jeremy Renner', data_nascimento: ISODate('1971-01-07') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 7, nome: 'Fantasia' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 192,
    titulo: 'O Último Samurai',
    duracao_minutos: 124,
    ano_lancamento: 1966,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 42, nome: 'Will Smith', data_nascimento: ISODate('1968-09-25') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 193,
    titulo: 'O Senhor da Guerra',
    duracao_minutos: 122,
    ano_lancamento: 1994,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 63, nome: 'Natalie Portman', data_nascimento: ISODate('1981-06-09') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 194,
    titulo: 'Black Hawk Down',
    duracao_minutos: 178,
    ano_lancamento: 2001,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 86, nome: 'Finn Wolfhard', data_nascimento: ISODate('2002-12-23') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 195,
    titulo: 'Platoon',
    duracao_minutos: 162,
    ano_lancamento: 1971,
    diretor_id: 26,
    diretor: { _id: 26, nome: 'Guy Ritchie', nacionalidade: 'Britânico' },
    atores: [
      { _id: 73, nome: 'Anya Taylor-Joy', data_nascimento: ISODate('1996-04-16') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 196,
    titulo: 'Apocalypse Now',
    duracao_minutos: 165,
    ano_lancamento: 1996,
    diretor_id: 36,
    diretor: { _id: 36, nome: 'Jordan Peele', nacionalidade: 'Americano' },
    atores: [
      { _id: 92, nome: 'Michelle Rodriguez', data_nascimento: ISODate('1978-07-12') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 4, nome: 'Drama' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 197,
    titulo: 'Nascido para Matar',
    duracao_minutos: 126,
    ano_lancamento: 1991,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 95, nome: 'Ludacris', data_nascimento: ISODate('1977-09-11') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 198,
    titulo: 'Dunkirk',
    duracao_minutos: 208,
    ano_lancamento: 2018,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 82, nome: 'Miles Teller', data_nascimento: ISODate('1987-02-20') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 9, nome: 'Biografia' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 199,
    titulo: '1917',
    duracao_minutos: 199,
    ano_lancamento: 1974,
    diretor_id: 34,
    diretor: { _id: 34, nome: 'Alfonso Cuarón', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 200,
    titulo: 'Hacksaw Ridge',
    duracao_minutos: 104,
    ano_lancamento: 2010,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 71, nome: 'Zendaya', data_nascimento: ISODate('1996-09-01') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 201,
    titulo: 'Até o Último Homem',
    duracao_minutos: 153,
    ano_lancamento: 1985,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 202,
    titulo: 'Pearl Harbor',
    duracao_minutos: 206,
    ano_lancamento: 1968,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 47, nome: 'Ryan Reynolds', data_nascimento: ISODate('1976-10-23') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 1, nome: 'Ação' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 203,
    titulo: 'Midway',
    duracao_minutos: 183,
    ano_lancamento: 1986,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 94, nome: 'Tyrese Gibson', data_nascimento: ISODate('1978-12-30') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 6, nome: 'Terror' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 204,
    titulo: 'Fury',
    duracao_minutos: 94,
    ano_lancamento: 1982,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 51, nome: 'Michael Fassbender', data_nascimento: ISODate('1977-04-02') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 205,
    titulo: 'Kill Bill: Volume 1',
    duracao_minutos: 138,
    ano_lancamento: 1964,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 100, nome: 'Jason Momoa', data_nascimento: ISODate('1979-08-01') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 5, nome: 'Suspense' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 206,
    titulo: 'Kill Bill: Volume 2',
    duracao_minutos: 93,
    ano_lancamento: 1995,
    diretor_id: 31,
    diretor: { _id: 31, nome: 'Akira Kurosawa', nacionalidade: 'Japonês' },
    atores: [
      { _id: 89, nome: 'Jason Statham', data_nascimento: ISODate('1967-07-26') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 207,
    titulo: 'Cães de Aluguel',
    duracao_minutos: 132,
    ano_lancamento: 1999,
    diretor_id: 32,
    diretor: { _id: 32, nome: 'Pedro Almodóvar', nacionalidade: 'Espanhol' },
    atores: [
      { _id: 91, nome: 'Paul Walker', data_nascimento: ISODate('1973-09-12') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 208,
    titulo: 'Jackie Brown',
    duracao_minutos: 95,
    ano_lancamento: 2012,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 78, nome: 'Tom Holland', data_nascimento: ISODate('1996-06-01') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 209,
    titulo: 'Os Oito Odiados',
    duracao_minutos: 131,
    ano_lancamento: 1996,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 88, nome: 'Dwayne Johnson', data_nascimento: ISODate('1972-05-02') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 210,
    titulo: 'Era Uma Vez em Hollywood',
    duracao_minutos: 129,
    ano_lancamento: 2017,
    diretor_id: 34,
    diretor: { _id: 34, nome: 'Alfonso Cuarón', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 50, nome: 'Daniel Day-Lewis', data_nascimento: ISODate('1957-04-29') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 211,
    titulo: 'Bomfim',
    duracao_minutos: 197,
    ano_lancamento: 2014,
    diretor_id: 23,
    diretor: { _id: 23, nome: 'Paul Thomas Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 212,
    titulo: 'Casino',
    duracao_minutos: 199,
    ano_lancamento: 1987,
    diretor_id: 49,
    diretor: { _id: 49, nome: 'Chad Stahelski', nacionalidade: 'Americano' },
    atores: [
      { _id: 89, nome: 'Jason Statham', data_nascimento: ISODate('1967-07-26') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 213,
    titulo: 'Os Bons Companheiros',
    duracao_minutos: 91,
    ano_lancamento: 1973,
    diretor_id: 47,
    diretor: { _id: 47, nome: 'Edgar Wright', nacionalidade: 'Britânico' },
    atores: [
      { _id: 60, nome: 'Octavia Spencer', data_nascimento: ISODate('1970-05-25') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 214,
    titulo: 'Touro Indomável',
    duracao_minutos: 181,
    ano_lancamento: 1968,
    diretor_id: 20,
    diretor: { _id: 20, nome: 'Tim Burton', nacionalidade: 'Americano' },
    atores: [
      { _id: 92, nome: 'Michelle Rodriguez', data_nascimento: ISODate('1978-07-12') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 215,
    titulo: 'Taxi Driver',
    duracao_minutos: 91,
    ano_lancamento: 1963,
    diretor_id: 26,
    diretor: { _id: 26, nome: 'Guy Ritchie', nacionalidade: 'Britânico' },
    atores: [
      { _id: 91, nome: 'Paul Walker', data_nascimento: ISODate('1973-09-12') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 216,
    titulo: 'Gangs of New York',
    duracao_minutos: 133,
    ano_lancamento: 1963,
    diretor_id: 32,
    diretor: { _id: 32, nome: 'Pedro Almodóvar', nacionalidade: 'Espanhol' },
    atores: [
      { _id: 99, nome: 'Oscar Isaac', data_nascimento: ISODate('1979-03-09') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 217,
    titulo: 'Aviador',
    duracao_minutos: 157,
    ano_lancamento: 1981,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 47, nome: 'Ryan Reynolds', data_nascimento: ISODate('1976-10-23') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 2, nome: 'Aventura' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 218,
    titulo: 'Birdman',
    duracao_minutos: 198,
    ano_lancamento: 2014,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 63, nome: 'Natalie Portman', data_nascimento: ISODate('1981-06-09') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 219,
    titulo: 'Amor à Queima-Roupa',
    duracao_minutos: 131,
    ano_lancamento: 1989,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 70, nome: 'Gal Gadot', data_nascimento: ISODate('1985-04-30') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 4, nome: 'Drama' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 220,
    titulo: '21 Gramas',
    duracao_minutos: 146,
    ano_lancamento: 2022,
    diretor_id: 34,
    diretor: { _id: 34, nome: 'Alfonso Cuarón', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 99, nome: 'Oscar Isaac', data_nascimento: ISODate('1979-03-09') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 221,
    titulo: 'Babel',
    duracao_minutos: 173,
    ano_lancamento: 2008,
    diretor_id: 43,
    diretor: { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano' },
    atores: [
      { _id: 85, nome: 'Noah Schnapp', data_nascimento: ISODate('2004-10-03') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 222,
    titulo: 'Carne Trêmula',
    duracao_minutos: 137,
    ano_lancamento: 1993,
    diretor_id: 33,
    diretor: { _id: 33, nome: 'Guillermo del Toro', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 69, nome: 'Margot Robbie', data_nascimento: ISODate('1990-07-02') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 223,
    titulo: 'A Pele que Habito',
    duracao_minutos: 140,
    ano_lancamento: 2022,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 85, nome: 'Noah Schnapp', data_nascimento: ISODate('2004-10-03') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 224,
    titulo: 'Tudo Sobre Minha Mãe',
    duracao_minutos: 105,
    ano_lancamento: 1981,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 75, nome: 'Emma Watson', data_nascimento: ISODate('1990-04-15') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 225,
    titulo: 'Mulheres à Beira de um Ataque de Nervos',
    duracao_minutos: 179,
    ano_lancamento: 1995,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 68, nome: 'Charlize Theron', data_nascimento: ISODate('1975-08-07') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 226,
    titulo: 'Volver',
    duracao_minutos: 114,
    ano_lancamento: 1999,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 39, nome: 'Jeremy Renner', data_nascimento: ISODate('1971-01-07') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 227,
    titulo: 'Dolor y Gloria',
    duracao_minutos: 172,
    ano_lancamento: 1962,
    diretor_id: 30,
    diretor: { _id: 30, nome: 'Hayao Miyazaki', nacionalidade: 'Japonês' },
    atores: [
      { _id: 86, nome: 'Finn Wolfhard', data_nascimento: ISODate('2002-12-23') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 5, nome: 'Suspense' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 228,
    titulo: 'A Forma da Água',
    duracao_minutos: 198,
    ano_lancamento: 1970,
    diretor_id: 44,
    diretor: { _id: 44, nome: 'Patty Jenkins', nacionalidade: 'Americana' },
    atores: [
      { _id: 70, nome: 'Gal Gadot', data_nascimento: ISODate('1985-04-30') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 229,
    titulo: 'O Labirinto do Fauno',
    duracao_minutos: 200,
    ano_lancamento: 1975,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 67, nome: 'Nicole Kidman', data_nascimento: ISODate('1967-06-20') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 230,
    titulo: 'Hellboy',
    duracao_minutos: 131,
    ano_lancamento: 1970,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 96, nome: 'Sung Kang', data_nascimento: ISODate('1972-04-08') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 231,
    titulo: 'Hellboy 2',
    duracao_minutos: 144,
    ano_lancamento: 1963,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 97, nome: 'Lucas Black', data_nascimento: ISODate('1982-11-29') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 232,
    titulo: 'Círculo de Fogo',
    duracao_minutos: 201,
    ano_lancamento: 1961,
    diretor_id: 24,
    diretor: { _id: 24, nome: 'Darren Aronofsky', nacionalidade: 'Americano' },
    atores: [
      { _id: 94, nome: 'Tyrese Gibson', data_nascimento: ISODate('1978-12-30') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 233,
    titulo: 'Blade 2',
    duracao_minutos: 149,
    ano_lancamento: 1990,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 46, nome: 'Jake Gyllenhaal', data_nascimento: ISODate('1980-12-19') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 234,
    titulo: 'Blade: Trinity',
    duracao_minutos: 166,
    ano_lancamento: 1960,
    diretor_id: 50,
    diretor: { _id: 50, nome: 'James Wan', nacionalidade: 'Australiano' },
    atores: [
      { _id: 100, nome: 'Jason Momoa', data_nascimento: ISODate('1979-08-01') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 2, nome: 'Aventura' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 235,
    titulo: 'O Cavaleiro das Trevas Ressurge',
    duracao_minutos: 102,
    ano_lancamento: 2000,
    diretor_id: 44,
    diretor: { _id: 44, nome: 'Patty Jenkins', nacionalidade: 'Americana' },
    atores: [
      { _id: 78, nome: 'Tom Holland', data_nascimento: ISODate('1996-06-01') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 236,
    titulo: 'Esquadrão Suicida',
    duracao_minutos: 194,
    ano_lancamento: 1963,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 78, nome: 'Tom Holland', data_nascimento: ISODate('1996-06-01') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 237,
    titulo: 'Aves de Rapina',
    duracao_minutos: 198,
    ano_lancamento: 1972,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 72, nome: 'Florence Pugh', data_nascimento: ISODate('1996-01-03') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 238,
    titulo: 'Flash',
    duracao_minutos: 103,
    ano_lancamento: 2012,
    diretor_id: 28,
    diretor: { _id: 28, nome: 'Bong Joon-ho', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 64, nome: 'Anne Hathaway', data_nascimento: ISODate('1982-11-12') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 239,
    titulo: 'Parasita',
    duracao_minutos: 112,
    ano_lancamento: 1992,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 49, nome: 'Colin Firth', data_nascimento: ISODate('1960-09-10') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 240,
    titulo: 'Memórias de um Assassino',
    duracao_minutos: 115,
    ano_lancamento: 2014,
    diretor_id: 43,
    diretor: { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano' },
    atores: [
      { _id: 78, nome: 'Tom Holland', data_nascimento: ISODate('1996-06-01') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 10, nome: 'Guerra' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 241,
    titulo: 'Oldboy',
    duracao_minutos: 208,
    ano_lancamento: 1962,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 59, nome: 'Viola Davis', data_nascimento: ISODate('1965-08-11') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 242,
    titulo: 'A Criada',
    duracao_minutos: 163,
    ano_lancamento: 1964,
    diretor_id: 21,
    diretor: { _id: 21, nome: 'Wes Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 44, nome: 'Anthony Hopkins', data_nascimento: ISODate('1937-12-31') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 1, nome: 'Ação' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 243,
    titulo: 'Burning',
    duracao_minutos: 164,
    ano_lancamento: 1978,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 57, nome: 'Chiwetel Ejiofor', data_nascimento: ISODate('1977-07-10') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 244,
    titulo: 'O Hospedeiro',
    duracao_minutos: 210,
    ano_lancamento: 2006,
    diretor_id: 38,
    diretor: { _id: 38, nome: 'Ari Aster', nacionalidade: 'Americano' },
    atores: [
      { _id: 43, nome: 'Morgan Freeman', data_nascimento: ISODate('1937-06-01') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 245,
    titulo: 'Train to Busan',
    duracao_minutos: 151,
    ano_lancamento: 1989,
    diretor_id: 43,
    diretor: { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano' },
    atores: [
      { _id: 41, nome: 'Denzel Washington', data_nascimento: ISODate('1954-12-28') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 11, nome: 'Mistério' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 246,
    titulo: 'Peninsula',
    duracao_minutos: 175,
    ano_lancamento: 2016,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 37, nome: 'Chris Hemsworth', data_nascimento: ISODate('1983-08-11') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 247,
    titulo: 'A Ilha',
    duracao_minutos: 145,
    ano_lancamento: 1961,
    diretor_id: 40,
    diretor: { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano' },
    atores: [
      { _id: 97, nome: 'Lucas Black', data_nascimento: ISODate('1982-11-29') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 248,
    titulo: 'O Serviço',
    duracao_minutos: 159,
    ano_lancamento: 1973,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 64, nome: 'Anne Hathaway', data_nascimento: ISODate('1982-11-12') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 249,
    titulo: 'Spirited Away',
    duracao_minutos: 205,
    ano_lancamento: 2005,
    diretor_id: 26,
    diretor: { _id: 26, nome: 'Guy Ritchie', nacionalidade: 'Britânico' },
    atores: [
      { _id: 61, nome: 'Emma Stone', data_nascimento: ISODate('1988-11-06') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 4, nome: 'Drama' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 250,
    titulo: 'A Viagem de Chihiro',
    duracao_minutos: 93,
    ano_lancamento: 1961,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 73, nome: 'Anya Taylor-Joy', data_nascimento: ISODate('1996-04-16') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 251,
    titulo: 'Meu Amigo Totoro',
    duracao_minutos: 99,
    ano_lancamento: 1995,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 35, nome: 'Chris Evans', data_nascimento: ISODate('1981-06-13') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 10, nome: 'Guerra' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 252,
    titulo: 'Princesa Mononoke',
    duracao_minutos: 105,
    ano_lancamento: 2005,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 81, nome: 'Zac Efron', data_nascimento: ISODate('1987-10-18') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 10, nome: 'Guerra' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 253,
    titulo: 'O Castelo Animado',
    duracao_minutos: 116,
    ano_lancamento: 1980,
    diretor_id: 34,
    diretor: { _id: 34, nome: 'Alfonso Cuarón', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 90, nome: 'Vin Diesel', data_nascimento: ISODate('1967-07-18') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 254,
    titulo: 'Ponyo',
    duracao_minutos: 150,
    ano_lancamento: 2006,
    diretor_id: 40,
    diretor: { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano' },
    atores: [
      { _id: 48, nome: 'Hugh Grant', data_nascimento: ISODate('1960-09-09') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 1, nome: 'Ação' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 255,
    titulo: 'O Vento Levanta',
    duracao_minutos: 136,
    ano_lancamento: 1993,
    diretor_id: 17,
    diretor: { _id: 17, nome: 'Stanley Kubrick', nacionalidade: 'Americano' },
    atores: [
      { _id: 100, nome: 'Jason Momoa', data_nascimento: ISODate('1979-08-01') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 256,
    titulo: 'Kiki\'s Delivery Service',
    duracao_minutos: 147,
    ano_lancamento: 1973,
    diretor_id: 40,
    diretor: { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano' },
    atores: [
      { _id: 71, nome: 'Zendaya', data_nascimento: ISODate('1996-09-01') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 10, nome: 'Guerra' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 257,
    titulo: 'Porco Rosso',
    duracao_minutos: 183,
    ano_lancamento: 2016,
    diretor_id: 49,
    diretor: { _id: 49, nome: 'Chad Stahelski', nacionalidade: 'Americano' },
    atores: [
      { _id: 47, nome: 'Ryan Reynolds', data_nascimento: ISODate('1976-10-23') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 258,
    titulo: 'Nausicaä do Vale do Vento',
    duracao_minutos: 169,
    ano_lancamento: 1987,
    diretor_id: 30,
    diretor: { _id: 30, nome: 'Hayao Miyazaki', nacionalidade: 'Japonês' },
    atores: [
      { _id: 56, nome: 'Idris Elba', data_nascimento: ISODate('1972-09-06') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 259,
    titulo: 'O Túmulo dos Vagalumes',
    duracao_minutos: 188,
    ano_lancamento: 2003,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 53, nome: 'Benedict Cumberbatch', data_nascimento: ISODate('1976-07-19') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 260,
    titulo: 'Akira',
    duracao_minutos: 129,
    ano_lancamento: 2016,
    diretor_id: 28,
    diretor: { _id: 28, nome: 'Bong Joon-ho', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 51, nome: 'Michael Fassbender', data_nascimento: ISODate('1977-04-02') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 261,
    titulo: 'Ghost in the Shell',
    duracao_minutos: 209,
    ano_lancamento: 1990,
    diretor_id: 32,
    diretor: { _id: 32, nome: 'Pedro Almodóvar', nacionalidade: 'Espanhol' },
    atores: [
      { _id: 83, nome: 'Ansel Elgort', data_nascimento: ISODate('1994-03-14') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 262,
    titulo: 'Perfect Blue',
    duracao_minutos: 96,
    ano_lancamento: 1973,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 62, nome: 'Jennifer Lawrence', data_nascimento: ISODate('1990-08-15') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 263,
    titulo: 'Paprika',
    duracao_minutos: 129,
    ano_lancamento: 1995,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 39, nome: 'Jeremy Renner', data_nascimento: ISODate('1971-01-07') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 264,
    titulo: 'Your Name',
    duracao_minutos: 103,
    ano_lancamento: 2019,
    diretor_id: 31,
    diretor: { _id: 31, nome: 'Akira Kurosawa', nacionalidade: 'Japonês' },
    atores: [
      { _id: 78, nome: 'Tom Holland', data_nascimento: ISODate('1996-06-01') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 9, nome: 'Biografia' }, { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 265,
    titulo: 'Weathering With You',
    duracao_minutos: 109,
    ano_lancamento: 1976,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 80, nome: 'Andrew Garfield', data_nascimento: ISODate('1983-08-20') }
    ],
    generos: [
      { _id: 2, nome: 'Aventura' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 266,
    titulo: 'A Silent Voice',
    duracao_minutos: 183,
    ano_lancamento: 2006,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 45, nome: 'Johnny Depp', data_nascimento: ISODate('1963-06-09') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 3, nome: 'Ficção Científica' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 267,
    titulo: 'I Want to Eat Your Pancreas',
    duracao_minutos: 199,
    ano_lancamento: 1978,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 64, nome: 'Anne Hathaway', data_nascimento: ISODate('1982-11-12') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 8, nome: 'Crime' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 268,
    titulo: 'The Boy and the Heron',
    duracao_minutos: 128,
    ano_lancamento: 1984,
    diretor_id: 29,
    diretor: { _id: 29, nome: 'Park Chan-wook', nacionalidade: 'Sul-Coreano' },
    atores: [
      { _id: 42, nome: 'Will Smith', data_nascimento: ISODate('1968-09-25') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 269,
    titulo: 'Suzume',
    duracao_minutos: 104,
    ano_lancamento: 2021,
    diretor_id: 37,
    diretor: { _id: 37, nome: 'Greta Gerwig', nacionalidade: 'Americana' },
    atores: [
      { _id: 76, nome: 'Daniel Radcliffe', data_nascimento: ISODate('1989-07-23') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 270,
    titulo: 'Demon Slayer: Mugen Train',
    duracao_minutos: 168,
    ano_lancamento: 2008,
    diretor_id: 42,
    diretor: { _id: 42, nome: 'Zack Snyder', nacionalidade: 'Americano' },
    atores: [
      { _id: 69, nome: 'Margot Robbie', data_nascimento: ISODate('1990-07-02') }
    ],
    generos: [
      { _id: 9, nome: 'Biografia' }, { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 271,
    titulo: 'Jujutsu Kaisen 0',
    duracao_minutos: 192,
    ano_lancamento: 2007,
    diretor_id: 43,
    diretor: { _id: 43, nome: 'J.J. Abrams', nacionalidade: 'Americano' },
    atores: [
      { _id: 42, nome: 'Will Smith', data_nascimento: ISODate('1968-09-25') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 272,
    titulo: 'One Piece Film: Red',
    duracao_minutos: 190,
    ano_lancamento: 2001,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 94, nome: 'Tyrese Gibson', data_nascimento: ISODate('1978-12-30') }
    ],
    generos: [
      { _id: 5, nome: 'Suspense' }, { _id: 2, nome: 'Aventura' }
    ]
  },
  {
    _id: 273,
    titulo: 'Dragon Ball Super: Broly',
    duracao_minutos: 191,
    ano_lancamento: 1970,
    diretor_id: 34,
    diretor: { _id: 34, nome: 'Alfonso Cuarón', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 68, nome: 'Charlize Theron', data_nascimento: ISODate('1975-08-07') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 274,
    titulo: 'Filme 214',
    duracao_minutos: 106,
    ano_lancamento: 1975,
    diretor_id: 18,
    diretor: { _id: 18, nome: 'Alfred Hitchcock', nacionalidade: 'Britânico' },
    atores: [
      { _id: 86, nome: 'Finn Wolfhard', data_nascimento: ISODate('2002-12-23') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 275,
    titulo: 'Filme 215',
    duracao_minutos: 185,
    ano_lancamento: 1964,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 38, nome: 'Mark Ruffalo', data_nascimento: ISODate('1967-11-22') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 10, nome: 'Guerra' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 276,
    titulo: 'Filme 216',
    duracao_minutos: 151,
    ano_lancamento: 1984,
    diretor_id: 35,
    diretor: { _id: 35, nome: 'Damien Chazelle', nacionalidade: 'Americano' },
    atores: [
      { _id: 74, nome: 'Saoirse Ronan', data_nascimento: ISODate('1994-04-12') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 277,
    titulo: 'Filme 217',
    duracao_minutos: 206,
    ano_lancamento: 1965,
    diretor_id: 40,
    diretor: { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano' },
    atores: [
      { _id: 59, nome: 'Viola Davis', data_nascimento: ISODate('1965-08-11') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 278,
    titulo: 'Filme 218',
    duracao_minutos: 203,
    ano_lancamento: 2021,
    diretor_id: 23,
    diretor: { _id: 23, nome: 'Paul Thomas Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 34, nome: 'Scarlett Johansson', data_nascimento: ISODate('1984-11-22') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 279,
    titulo: 'Filme 219',
    duracao_minutos: 114,
    ano_lancamento: 1963,
    diretor_id: 19,
    diretor: { _id: 19, nome: 'Clint Eastwood', nacionalidade: 'Americano' },
    atores: [
      { _id: 91, nome: 'Paul Walker', data_nascimento: ISODate('1973-09-12') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 280,
    titulo: 'Filme 220',
    duracao_minutos: 136,
    ano_lancamento: 1970,
    diretor_id: 26,
    diretor: { _id: 26, nome: 'Guy Ritchie', nacionalidade: 'Britânico' },
    atores: [
      { _id: 56, nome: 'Idris Elba', data_nascimento: ISODate('1972-09-06') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 8, nome: 'Crime' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 281,
    titulo: 'Filme 221',
    duracao_minutos: 179,
    ano_lancamento: 2020,
    diretor_id: 37,
    diretor: { _id: 37, nome: 'Greta Gerwig', nacionalidade: 'Americana' },
    atores: [
      { _id: 90, nome: 'Vin Diesel', data_nascimento: ISODate('1967-07-18') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 282,
    titulo: 'Filme 222',
    duracao_minutos: 141,
    ano_lancamento: 1971,
    diretor_id: 33,
    diretor: { _id: 33, nome: 'Guillermo del Toro', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 63, nome: 'Natalie Portman', data_nascimento: ISODate('1981-06-09') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 283,
    titulo: 'Filme 223',
    duracao_minutos: 188,
    ano_lancamento: 1961,
    diretor_id: 42,
    diretor: { _id: 42, nome: 'Zack Snyder', nacionalidade: 'Americano' },
    atores: [
      { _id: 50, nome: 'Daniel Day-Lewis', data_nascimento: ISODate('1957-04-29') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 284,
    titulo: 'Filme 224',
    duracao_minutos: 192,
    ano_lancamento: 2018,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 74, nome: 'Saoirse Ronan', data_nascimento: ISODate('1994-04-12') }
    ],
    generos: [
      { _id: 6, nome: 'Terror' }, { _id: 10, nome: 'Guerra' }
    ]
  },
  {
    _id: 285,
    titulo: 'Filme 225',
    duracao_minutos: 130,
    ano_lancamento: 1994,
    diretor_id: 40,
    diretor: { _id: 40, nome: 'Ron Howard', nacionalidade: 'Americano' },
    atores: [
      { _id: 48, nome: 'Hugh Grant', data_nascimento: ISODate('1960-09-09') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 286,
    titulo: 'Filme 226',
    duracao_minutos: 179,
    ano_lancamento: 2000,
    diretor_id: 21,
    diretor: { _id: 21, nome: 'Wes Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 69, nome: 'Margot Robbie', data_nascimento: ISODate('1990-07-02') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 1, nome: 'Ação' }, { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 287,
    titulo: 'Filme 227',
    duracao_minutos: 174,
    ano_lancamento: 1986,
    diretor_id: 48,
    diretor: { _id: 48, nome: 'Christopher McQuarrie', nacionalidade: 'Americano' },
    atores: [
      { _id: 97, nome: 'Lucas Black', data_nascimento: ISODate('1982-11-29') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 288,
    titulo: 'Filme 228',
    duracao_minutos: 156,
    ano_lancamento: 2019,
    diretor_id: 27,
    diretor: { _id: 27, nome: 'Sam Mendes', nacionalidade: 'Britânico' },
    atores: [
      { _id: 50, nome: 'Daniel Day-Lewis', data_nascimento: ISODate('1957-04-29') }
    ],
    generos: [
      { _id: 4, nome: 'Drama' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 289,
    titulo: 'Filme 229',
    duracao_minutos: 107,
    ano_lancamento: 1998,
    diretor_id: 44,
    diretor: { _id: 44, nome: 'Patty Jenkins', nacionalidade: 'Americana' },
    atores: [
      { _id: 59, nome: 'Viola Davis', data_nascimento: ISODate('1965-08-11') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }
    ]
  },
  {
    _id: 290,
    titulo: 'Filme 230',
    duracao_minutos: 140,
    ano_lancamento: 1971,
    diretor_id: 21,
    diretor: { _id: 21, nome: 'Wes Anderson', nacionalidade: 'Americano' },
    atores: [
      { _id: 98, nome: 'John Cena', data_nascimento: ISODate('1977-04-23') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 291,
    titulo: 'Filme 231',
    duracao_minutos: 198,
    ano_lancamento: 2006,
    diretor_id: 46,
    diretor: { _id: 46, nome: 'Taika Waititi', nacionalidade: 'Neozelandês' },
    atores: [
      { _id: 43, nome: 'Morgan Freeman', data_nascimento: ISODate('1937-06-01') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }
    ]
  },
  {
    _id: 292,
    titulo: 'Filme 232',
    duracao_minutos: 125,
    ano_lancamento: 1964,
    diretor_id: 41,
    diretor: { _id: 41, nome: 'Michael Bay', nacionalidade: 'Americano' },
    atores: [
      { _id: 91, nome: 'Paul Walker', data_nascimento: ISODate('1973-09-12') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }
    ]
  },
  {
    _id: 293,
    titulo: 'Filme 233',
    duracao_minutos: 199,
    ano_lancamento: 2017,
    diretor_id: 44,
    diretor: { _id: 44, nome: 'Patty Jenkins', nacionalidade: 'Americana' },
    atores: [
      { _id: 79, nome: 'Tobey Maguire', data_nascimento: ISODate('1975-06-27') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 294,
    titulo: 'Filme 234',
    duracao_minutos: 139,
    ano_lancamento: 1993,
    diretor_id: 25,
    diretor: { _id: 25, nome: 'Danny Boyle', nacionalidade: 'Britânico' },
    atores: [
      { _id: 35, nome: 'Chris Evans', data_nascimento: ISODate('1981-06-13') }
    ],
    generos: [
      { _id: 3, nome: 'Ficção Científica' }, { _id: 11, nome: 'Mistério' }, { _id: 6, nome: 'Terror' }
    ]
  },
  {
    _id: 295,
    titulo: 'Filme 235',
    duracao_minutos: 203,
    ano_lancamento: 1969,
    diretor_id: 37,
    diretor: { _id: 37, nome: 'Greta Gerwig', nacionalidade: 'Americana' },
    atores: [
      { _id: 94, nome: 'Tyrese Gibson', data_nascimento: ISODate('1978-12-30') }
    ],
    generos: [
      { _id: 8, nome: 'Crime' }, { _id: 6, nome: 'Terror' }, { _id: 5, nome: 'Suspense' }
    ]
  },
  {
    _id: 296,
    titulo: 'Filme 236',
    duracao_minutos: 145,
    ano_lancamento: 2009,
    diretor_id: 33,
    diretor: { _id: 33, nome: 'Guillermo del Toro', nacionalidade: 'Mexicano' },
    atores: [
      { _id: 100, nome: 'Jason Momoa', data_nascimento: ISODate('1979-08-01') }
    ],
    generos: [
      { _id: 10, nome: 'Guerra' }, { _id: 4, nome: 'Drama' }, { _id: 9, nome: 'Biografia' }
    ]
  },
  {
    _id: 297,
    titulo: 'Filme 237',
    duracao_minutos: 119,
    ano_lancamento: 1979,
    diretor_id: 39,
    diretor: { _id: 39, nome: 'Robert Zemeckis', nacionalidade: 'Americano' },
    atores: [
      { _id: 57, nome: 'Chiwetel Ejiofor', data_nascimento: ISODate('1977-07-10') }
    ],
    generos: [
      { _id: 1, nome: 'Ação' }, { _id: 11, nome: 'Mistério' }
    ]
  },
  {
    _id: 298,
    titulo: 'Filme 238',
    duracao_minutos: 135,
    ano_lancamento: 1989,
    diretor_id: 22,
    diretor: { _id: 22, nome: 'Coen Brothers', nacionalidade: 'Americano' },
    atores: [
      { _id: 60, nome: 'Octavia Spencer', data_nascimento: ISODate('1970-05-25') }
    ],
    generos: [
      { _id: 11, nome: 'Mistério' }, { _id: 2, nome: 'Aventura' }, { _id: 4, nome: 'Drama' }
    ]
  },
  {
    _id: 299,
    titulo: 'Filme 239',
    duracao_minutos: 146,
    ano_lancamento: 1965,
    diretor_id: 45,
    diretor: { _id: 45, nome: 'Ryan Coogler', nacionalidade: 'Americano' },
    atores: [
      { _id: 52, nome: 'James McAvoy', data_nascimento: ISODate('1979-04-21') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }
    ]
  },
  {
    _id: 300,
    titulo: 'Filme 240',
    duracao_minutos: 164,
    ano_lancamento: 1965,
    diretor_id: 44,
    diretor: { _id: 44, nome: 'Patty Jenkins', nacionalidade: 'Americana' },
    atores: [
      { _id: 85, nome: 'Noah Schnapp', data_nascimento: ISODate('2004-10-03') }
    ],
    generos: [
      { _id: 7, nome: 'Fantasia' }, { _id: 4, nome: 'Drama' }, { _id: 9, nome: 'Biografia' }
    ]
  }
  ]);

  db.usuarios.insertMany([
  { _id: 1, nome: 'Ana Souza', email: 'ana.souza1@example.com', telefone: '(11) 91234-1001', data_nascimento: ISODate('1990-03-14') },
  { _id: 2, nome: 'João Pereira', email: 'joao.pereira2@example.com', telefone: '(21) 92345-1002', data_nascimento: ISODate('1988-07-22') },
  { _id: 3, nome: 'Mariana Oliveira', email: 'mariana.oliveira3@example.com', telefone: '(31) 93456-1003', data_nascimento: ISODate('1995-11-05') },
  { _id: 4, nome: 'Carlos Santos', email: 'carlos.santos4@example.com', telefone: '(41) 94567-1004', data_nascimento: ISODate('1987-02-17') },
  { _id: 5, nome: 'Fernanda Lima', email: 'fernanda.lima5@example.com', telefone: '(51) 95678-1005', data_nascimento: ISODate('1993-09-08') },
  { _id: 6, nome: 'Rafael Alves', email: 'rafael.alves6@example.com', telefone: '(61) 96789-1006', data_nascimento: ISODate('1989-12-20') },
  { _id: 7, nome: 'Juliana Machado', email: 'juliana.machado7@example.com', telefone: '(71) 97890-1007', data_nascimento: ISODate('1994-05-30') },
  { _id: 8, nome: 'Bruno Ribeiro', email: 'bruno.ribeiro8@example.com', telefone: '(81) 98901-1008', data_nascimento: ISODate('1991-06-10') },
  { _id: 9, nome: 'Amanda Teixeira', email: 'amanda.teixeira9@example.com', telefone: '(91) 99012-1009', data_nascimento: ISODate('1992-08-26') },
  { _id: 10, nome: 'Lucas Carvalho', email: 'lucas.carvalho10@example.com', telefone: '(11) 90123-1010', data_nascimento: ISODate('1985-01-03') },
  { _id: 11, nome: 'Beatriz Gomes', email: 'beatriz.gomes11@example.com', telefone: '(21) 91234-1011', data_nascimento: ISODate('1996-10-11') },
  { _id: 12, nome: 'Eduardo Rocha', email: 'eduardo.rocha12@example.com', telefone: '(31) 92345-1012', data_nascimento: ISODate('1984-04-19') },
  { _id: 13, nome: 'Camila Batista', email: 'camila.batista13@example.com', telefone: '(41) 93456-1013', data_nascimento: ISODate('1993-12-01') },
  { _id: 14, nome: 'Felipe Barros', email: 'felipe.barros14@example.com', telefone: '(51) 94567-1014', data_nascimento: ISODate('1997-03-27') },
  { _id: 15, nome: 'Larissa Pires', email: 'larissa.pires15@example.com', telefone: '(61) 95678-1015', data_nascimento: ISODate('1990-08-15') },
  { _id: 16, nome: 'Pedro Moraes', email: 'pedro.moraes16@example.com', telefone: '(71) 96789-1016', data_nascimento: ISODate('1992-06-29') },
  { _id: 17, nome: 'Isabela Ferreira', email: 'isabela.ferreira17@example.com', telefone: '(81) 97890-1017', data_nascimento: ISODate('1994-01-21') },
  { _id: 18, nome: 'Gabriel Martins', email: 'gabriel.martins18@example.com', telefone: '(91) 98901-1018', data_nascimento: ISODate('1988-09-02') },
  { _id: 19, nome: 'Natália Correia', email: 'natalia.correia19@example.com', telefone: '(11) 99012-1019', data_nascimento: ISODate('1986-05-14') },
  { _id: 20, nome: 'Henrique Duarte', email: 'henrique.duarte20@example.com', telefone: '(21) 90123-1020', data_nascimento: ISODate('1995-07-07') },
  { _id: 21, nome: 'Sofia Cardoso', email: 'sofia.cardoso21@example.com', telefone: '(31) 91234-1021', data_nascimento: ISODate('1993-02-18') },
  { _id: 22, nome: 'André Figueiredo', email: 'andre.figueiredo22@example.com', telefone: '(41) 92345-1022', data_nascimento: ISODate('1989-11-30') },
  { _id: 23, nome: 'Paula Nunes', email: 'paula.nunes23@example.com', telefone: '(51) 93456-1023', data_nascimento: ISODate('1996-01-09') },
  { _id: 24, nome: 'Matheus Barreira', email: 'matheus.barreira24@example.com', telefone: '(61) 94567-1024', data_nascimento: ISODate('1991-10-16') },
  { _id: 25, nome: 'Renata Assis', email: 'renata.assis25@example.com', telefone: '(71) 95678-1025', data_nascimento: ISODate('1990-12-14') },
  { _id: 26, nome: 'Daniel Araujo', email: 'daniel.araujo26@example.com', telefone: '(81) 96789-1026', data_nascimento: ISODate('1987-03-22') },
  { _id: 27, nome: 'Carolina Braga', email: 'carolina.braga27@example.com', telefone: '(91) 97890-1027', data_nascimento: ISODate('1995-08-05') },
  { _id: 28, nome: 'Diego Prado', email: 'diego.prado28@example.com', telefone: '(11) 98901-1028', data_nascimento: ISODate('1992-04-26') },
  { _id: 29, nome: 'Vitória Monteiro', email: 'vitoria.monteiro29@example.com', telefone: '(21) 99012-1029', data_nascimento: ISODate('1994-09-12') },
  { _id: 30, nome: 'Rodrigo Cunha', email: 'rodrigo.cunha30@example.com', telefone: '(31) 90123-1030', data_nascimento: ISODate('1988-06-01') },
  { _id: 31, nome: 'Letícia Ramos', email: 'leticia.ramos31@example.com', telefone: '(41) 91234-1031', data_nascimento: ISODate('1993-11-03') },
  { _id: 32, nome: 'Alexandre Castro', email: 'alexandre.castro32@example.com', telefone: '(51) 92345-1032', data_nascimento: ISODate('1997-02-15') },
  { _id: 33, nome: 'Bruna Freire', email: 'bruna.freire33@example.com', telefone: '(61) 93456-1033', data_nascimento: ISODate('1990-03-28') },
  { _id: 34, nome: 'Marcelo Guimarães', email: 'marcelo.guimaraes34@example.com', telefone: '(71) 94567-1034', data_nascimento: ISODate('1989-10-07') },
  { _id: 35, nome: 'Patricia Torres', email: 'patricia.torres35@example.com', telefone: '(81) 95678-1035', data_nascimento: ISODate('1991-07-20') },
  { _id: 36, nome: 'Thiago Reis', email: 'thiago.reis36@example.com', telefone: '(91) 96789-1036', data_nascimento: ISODate('1996-05-25') },
  { _id: 37, nome: 'Bianca Furtado', email: 'bianca.furtado37@example.com', telefone: '(11) 97890-1037', data_nascimento: ISODate('1992-12-17') },
  { _id: 38, nome: 'Jorge Sales', email: 'jorge.sales38@example.com', telefone: '(21) 98901-1038', data_nascimento: ISODate('1985-04-21') },
  { _id: 39, nome: 'Elisa Campos', email: 'elisa.campos39@example.com', telefone: '(31) 99012-1039', data_nascimento: ISODate('1994-06-09') },
  { _id: 40, nome: 'Renato Viana', email: 'renato.viana40@example.com', telefone: '(41) 90123-1040', data_nascimento: ISODate('1987-01-28') },
  { _id: 41, nome: 'Débora Teles', email: 'debora.teles41@example.com', telefone: '(51) 91234-1041', data_nascimento: ISODate('1995-10-29') },
  { _id: 42, nome: 'Luciano Matos', email: 'luciano.matos42@example.com', telefone: '(61) 92345-1042', data_nascimento: ISODate('1990-08-11') },
  { _id: 43, nome: 'Esther Paiva', email: 'esther.paiva43@example.com', telefone: '(71) 93456-1043', data_nascimento: ISODate('1993-02-03') },
  { _id: 44, nome: 'Vinícius Leal', email: 'vinicius.leal44@example.com', telefone: '(81) 94567-1044', data_nascimento: ISODate('1989-09-19') },
  { _id: 45, nome: 'Aline Barreto', email: 'aline.barreto45@example.com', telefone: '(91) 95678-1045', data_nascimento: ISODate('1992-03-13') },
  { _id: 46, nome: 'Guilherme Pacheco', email: 'guilherme.pacheco46@example.com', telefone: '(11) 96789-1046', data_nascimento: ISODate('1988-12-04') },
  { _id: 47, nome: 'Roberta Lemos', email: 'roberta.lemos47@example.com', telefone: '(21) 97890-1047', data_nascimento: ISODate('1996-07-24') },
  { _id: 48, nome: 'Samuel Queiroz', email: 'samuel.queiroz48@example.com', telefone: '(31) 98901-1048', data_nascimento: ISODate('1989-05-18') },
  { _id: 49, nome: 'Yasmin Rocha', email: 'yasmin.rocha49@example.com', telefone: '(41) 99012-1049', data_nascimento: ISODate('1994-01-26') },
  { _id: 50, nome: 'Eduardo Tavares', email: 'eduardo.tavares50@example.com', telefone: '(51) 90123-1050', data_nascimento: ISODate('1991-11-22') },
  { _id: 51, nome: 'Rafaela Dias', email: 'rafaela.dias51@example.com', telefone: '(61) 91234-1051', data_nascimento: ISODate('1986-03-18') },
  { _id: 52, nome: 'Hugo Moreira', email: 'hugo.moreira52@example.com', telefone: '(71) 92345-1052', data_nascimento: ISODate('1995-08-17') },
  { _id: 53, nome: 'Manuela Coelho', email: 'manuela.coelho53@example.com', telefone: '(81) 93456-1053', data_nascimento: ISODate('1993-12-06') },
  { _id: 54, nome: 'Leonardo Chaves', email: 'leonardo.chaves54@example.com', telefone: '(91) 94567-1054', data_nascimento: ISODate('1987-09-15') },
  { _id: 55, nome: 'Clarice Porto', email: 'clarice.porto55@example.com', telefone: '(11) 95678-1055', data_nascimento: ISODate('1992-07-11') },
  { _id: 56, nome: 'Igor Silveira', email: 'igor.silveira56@example.com', telefone: '(21) 96789-1056', data_nascimento: ISODate('1988-04-08') },
  { _id: 57, nome: 'Melissa Antunes', email: 'melissa.antunes57@example.com', telefone: '(31) 97890-1057', data_nascimento: ISODate('1996-06-30') },
  { _id: 58, nome: 'Fabio Fonseca', email: 'fabio.fonseca58@example.com', telefone: '(41) 98901-1058', data_nascimento: ISODate('1985-10-03') },
  { _id: 59, nome: 'Jéssica Azevedo', email: 'jessica.azevedo59@example.com', telefone: '(51) 99012-1059', data_nascimento: ISODate('1994-02-27') },
  { _id: 60, nome: 'Otávio Pinheiro', email: 'otavio.pinheiro60@example.com', telefone: '(61) 90123-1060', data_nascimento: ISODate('1991-09-05') },
  { _id: 61, nome: 'Sabrina Costa', email: 'sabrina.costa61@example.com', telefone: '(71) 91234-1061', data_nascimento: ISODate('1993-03-29') },
  { _id: 62, nome: 'Caio Nogueira', email: 'caio.nogueira62@example.com', telefone: '(81) 92345-1062', data_nascimento: ISODate('1990-10-13') },
  { _id: 63, nome: 'Talita Meireles', email: 'talita.meireles63@example.com', telefone: '(91) 93456-1063', data_nascimento: ISODate('1988-08-31') },
  { _id: 64, nome: 'Renato Cardim', email: 'renato.cardim64@example.com', telefone: '(11) 94567-1064', data_nascimento: ISODate('1987-12-23') },
  { _id: 65, nome: 'Mirella Peixoto', email: 'mirella.peixoto65@example.com', telefone: '(21) 95678-1065', data_nascimento: ISODate('1996-11-09') },
  { _id: 66, nome: 'Nicolas Serpa', email: 'nicolas.serpa66@example.com', telefone: '(31) 96789-1066', data_nascimento: ISODate('1992-01-12') },
  { _id: 67, nome: 'Priscila Moura', email: 'priscila.moura67@example.com', telefone: '(41) 97890-1067', data_nascimento: ISODate('1993-04-04') },
  { _id: 68, nome: 'André Vidal', email: 'andre.vidal68@example.com', telefone: '(51) 98901-1068', data_nascimento: ISODate('1989-07-02') },
  { _id: 69, nome: 'Viviane Rangel', email: 'viviane.rangel69@example.com', telefone: '(61) 99012-1069', data_nascimento: ISODate('1991-05-16') },
  { _id: 70, nome: 'Mauro Pimenta', email: 'mauro.pimenta70@example.com', telefone: '(71) 90123-1070', data_nascimento: ISODate('1985-08-28') },
  { _id: 71, nome: 'Evelyn Araújo', email: 'evelyn.araujo71@example.com', telefone: '(81) 91234-1071', data_nascimento: ISODate('1994-12-25') },
  { _id: 72, nome: 'Arthur Linhares', email: 'arthur.linhares72@example.com', telefone: '(91) 92345-1072', data_nascimento: ISODate('1990-06-18') },
  { _id: 73, nome: 'Brenda Moraes', email: 'brenda.moraes73@example.com', telefone: '(11) 93456-1073', data_nascimento: ISODate('1995-07-01') },
  { _id: 74, nome: 'Raul Neves', email: 'raul.neves74@example.com', telefone: '(21) 94567-1074', data_nascimento: ISODate('1987-03-10') },
  { _id: 75, nome: 'Paula Andrade', email: 'paula.andrade75@example.com', telefone: '(31) 95678-1075', data_nascimento: ISODate('1992-02-09') },
  { _id: 76, nome: 'Everton Amaral', email: 'everton.amaral76@example.com', telefone: '(41) 96789-1076', data_nascimento: ISODate('1988-05-12') },
  { _id: 77, nome: 'Laura Silvestre', email: 'laura.silvestre77@example.com', telefone: '(51) 97890-1077', data_nascimento: ISODate('1996-09-23') },
  { _id: 78, nome: 'Douglas Freitas', email: 'douglas.freitas78@example.com', telefone: '(61) 98901-1078', data_nascimento: ISODate('1990-01-19') },
  { _id: 79, nome: 'Júlia Montenegro', email: 'julia.montenegro79@example.com', telefone: '(71) 99012-1079', data_nascimento: ISODate('1993-11-14') },
  { _id: 80, nome: 'Ricardo Salles', email: 'ricardo.salles80@example.com', telefone: '(81) 90123-1080', data_nascimento: ISODate('1986-04-27') }
  ]);

  db.listas.insertMany([
  { _id: 1, titulo: 'Meus Favoritos de Ficção Científica', descricao: 'Filmes de ficção científica que marcaram minha vida', data_criacao: ISODate('2023-01-15'), usuario_id: 1, filmes_ids: [1, 2, 5, 13, 18, 28, 29, 30, 32, 34, 35, 36, 49] },
  { _id: 2, titulo: 'Clássicos do Cinema', descricao: 'Os melhores filmes clássicos de todos os tempos', data_criacao: ISODate('2023-02-10'), usuario_id: 2, filmes_ids: [7, 14, 17, 18, 25, 26, 27, 37, 40, 41, 50] },
  { _id: 3, titulo: 'Trilogias Épicas', descricao: 'Trilogias que todo mundo deveria assistir', data_criacao: ISODate('2023-03-05'), usuario_id: 3, filmes_ids: [10, 11, 12, 25, 26, 27, 34, 35, 36, 40, 41, 42] },
  { _id: 4, titulo: 'Filmes para Assistir com a Família', descricao: 'Filmes adequados para todas as idades', data_criacao: ISODate('2023-04-20'), usuario_id: 4, filmes_ids: [10, 11, 12, 13, 14, 25, 26, 27, 29, 33, 37, 39, 49] },
  { _id: 5, titulo: 'Suspense e Mistério', descricao: 'Os melhores filmes de suspense e mistério', data_criacao: ISODate('2023-05-12'), usuario_id: 5, filmes_ids: [2, 7, 18, 20, 21, 24, 29, 30, 32, 45, 50] },
  { _id: 6, titulo: 'Ação e Aventura', descricao: 'Filmes de ação que não posso perder', data_criacao: ISODate('2023-06-18'), usuario_id: 6, filmes_ids: [3, 4, 6, 8, 9, 15, 16, 25, 26, 27, 31, 34, 35, 36, 44, 47] },
  { _id: 7, titulo: 'Dramas Emocionantes', descricao: 'Filmes que me fizeram chorar', data_criacao: ISODate('2023-07-22'), usuario_id: 7, filmes_ids: [1, 6, 16, 19, 22, 31, 37, 38, 40, 41, 42, 43, 46, 47] },
  { _id: 8, titulo: 'Christopher Nolan Collection', descricao: 'Todos os filmes do diretor Christopher Nolan', data_criacao: ISODate('2023-08-30'), usuario_id: 8, filmes_ids: [1, 2, 3, 44, 45] },
  { _id: 9, titulo: 'Star Wars Saga', descricao: 'A saga completa de Star Wars', data_criacao: ISODate('2023-09-14'), usuario_id: 9, filmes_ids: [25, 26, 27] },
  { _id: 10, titulo: 'Matrix Trilogy', descricao: 'A trilogia Matrix completa', data_criacao: ISODate('2023-10-05'), usuario_id: 10, filmes_ids: [34, 35, 36] },
  { _id: 11, titulo: 'Filmes de Terror', descricao: 'Os melhores filmes de terror', data_criacao: ISODate('2023-11-11'), usuario_id: 11, filmes_ids: [17, 21, 50] },
  { _id: 12, titulo: 'Oscar Winners', descricao: 'Filmes que ganharam o Oscar', data_criacao: ISODate('2023-12-25'), usuario_id: 12, filmes_ids: [6, 37, 40, 41, 50] },
  { _id: 13, titulo: 'Filmes para Maratonar', descricao: 'Filmes longos para assistir em um dia', data_criacao: ISODate('2024-01-08'), usuario_id: 13, filmes_ids: [1, 6, 10, 11, 12, 22, 31, 41, 46] },
  { _id: 14, titulo: 'Comédias Clássicas', descricao: 'Filmes de comédia que nunca saem de moda', data_criacao: ISODate('2024-02-14'), usuario_id: 14, filmes_ids: [33, 37, 48] },
  { _id: 15, titulo: 'Filmes de Guerra', descricao: 'Os melhores filmes sobre guerra', data_criacao: ISODate('2024-03-20'), usuario_id: 15, filmes_ids: [8, 31, 47] },
  { _id: 16, titulo: 'Filmes Brasileiros', descricao: 'Grandes produções do cinema brasileiro', data_criacao: ISODate('2024-04-10'), usuario_id: 16, filmes_ids: [39] },
  { _id: 17, titulo: 'Filmes para Assistir no Fim de Semana', descricao: 'Seleção especial para relaxar', data_criacao: ISODate('2024-05-15'), usuario_id: 17, filmes_ids: [13, 14, 29, 33, 37, 49] },
  { _id: 18, titulo: 'Filmes com Plot Twist', descricao: 'Filmes com reviravoltas inesperadas', data_criacao: ISODate('2024-06-22'), usuario_id: 18, filmes_ids: [2, 19, 24, 29, 32, 45] },
  { _id: 19, titulo: 'Filmes Baseados em Livros', descricao: 'Adaptações literárias que valem a pena', data_criacao: ISODate('2024-07-30'), usuario_id: 19, filmes_ids: [1, 10, 11, 12, 28, 38, 50] },
  { _id: 20, titulo: 'Filmes de Super-heróis', descricao: 'Os melhores filmes de super-heróis', data_criacao: ISODate('2024-08-12'), usuario_id: 20, filmes_ids: [3, 43, 44] },
  { _id: 21, titulo: 'Filmes para Assistir no Inverno', descricao: 'Filmes perfeitos para dias frios', data_criacao: ISODate('2024-09-18'), usuario_id: 21, filmes_ids: [1, 6, 16, 22, 37, 40, 41, 42] },
  { _id: 22, titulo: 'Filmes de Espionagem', descricao: 'Thrillers de espionagem e ação', data_criacao: ISODate('2024-10-25'), usuario_id: 22, filmes_ids: [2, 23, 32] },
  { _id: 23, titulo: 'Filmes Históricos', descricao: 'Dramas históricos imperdíveis', data_criacao: ISODate('2024-11-05'), usuario_id: 23, filmes_ids: [16, 31, 40, 41, 42, 47] },
  { _id: 24, titulo: 'Filmes para Assistir no Verão', descricao: 'Filmes leves para o verão', data_criacao: ISODate('2024-12-10'), usuario_id: 24, filmes_ids: [5, 13, 15, 25, 26, 27, 33, 49] },
  { _id: 25, titulo: 'Top 10 Melhores Filmes', descricao: 'Meus 10 filmes favoritos de todos os tempos', data_criacao: ISODate('2024-12-20'), usuario_id: 25, filmes_ids: [1, 3, 10, 19, 25, 34, 37, 40, 50] },
  { _id: 26, titulo: 'Filmes de Animação', descricao: 'Os melhores filmes de animação de todos os tempos', data_criacao: ISODate('2025-01-05'), usuario_id: 26, filmes_ids: [120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130] },
  { _id: 27, titulo: 'Filmes de Romance', descricao: 'Dramas românticos imperdíveis', data_criacao: ISODate('2025-01-10'), usuario_id: 27, filmes_ids: [6, 22, 31, 33, 37, 40, 41, 42] },
  { _id: 28, titulo: 'Filmes Independentes', descricao: 'Produções independentes que valem a pena', data_criacao: ISODate('2025-01-15'), usuario_id: 28, filmes_ids: [19, 21, 24, 29, 43, 45, 47, 48] },
  { _id: 29, titulo: 'Filmes de Comédia', descricao: 'Os filmes mais engraçados', data_criacao: ISODate('2025-01-20'), usuario_id: 29, filmes_ids: [33, 37, 48, 9, 22, 39] },
  { _id: 30, titulo: 'Filmes de Aventura', descricao: 'Aventuras épicas e emocionantes', data_criacao: ISODate('2025-01-25'), usuario_id: 30, filmes_ids: [1, 5, 6, 10, 11, 12, 13, 15, 16, 25, 26, 27, 31] },
  { _id: 31, titulo: 'Filmes de Ficção Científica Moderna', descricao: 'Sci-fi contemporâneo de alta qualidade', data_criacao: ISODate('2025-02-01'), usuario_id: 31, filmes_ids: [1, 2, 5, 28, 29, 30, 32, 34, 35, 36, 49] },
  { _id: 32, titulo: 'Filmes de Thriller Psicológico', descricao: 'Thrillers que mexem com a mente', data_criacao: ISODate('2025-02-05'), usuario_id: 32, filmes_ids: [2, 19, 20, 21, 24, 29, 32, 45, 50] },
  { _id: 33, titulo: 'Filmes de Ação Intensa', descricao: 'Ação pura e adrenalina', data_criacao: ISODate('2025-02-10'), usuario_id: 33, filmes_ids: [3, 4, 6, 8, 9, 15, 16, 25, 26, 27, 34, 35, 36, 44, 47] },
  { _id: 34, titulo: 'Filmes de Drama Social', descricao: 'Dramas que retratam questões sociais', data_criacao: ISODate('2025-02-15'), usuario_id: 34, filmes_ids: [1, 6, 16, 19, 22, 31, 37, 38, 40, 41, 42, 43, 46, 47] },
  { _id: 35, titulo: 'Filmes de Fantasia', descricao: 'Mundos mágicos e fantásticos', data_criacao: ISODate('2025-02-20'), usuario_id: 35, filmes_ids: [5, 7, 10, 11, 12, 25, 26, 27, 28, 34, 35, 36] },
  { _id: 36, titulo: 'Filmes de Crime', descricao: 'Histórias de crime e investigação', data_criacao: ISODate('2025-02-25'), usuario_id: 36, filmes_ids: [3, 7, 8, 9, 21, 22, 23, 40, 41, 42, 43, 45, 46, 50] },
  { _id: 37, titulo: 'Filmes de Biografia', descricao: 'Biografias inspiradoras', data_criacao: ISODate('2025-03-01'), usuario_id: 37, filmes_ids: [31, 33, 37, 38, 39, 40, 41, 42, 47, 48] },
  { _id: 38, titulo: 'Filmes de Documentário', descricao: 'Documentários impactantes', data_criacao: ISODate('2025-03-05'), usuario_id: 38, filmes_ids: [1, 6, 16, 31, 37, 38, 40, 41, 47] },
  { _id: 39, titulo: 'Filmes de Western', descricao: 'Clássicos do faroeste', data_criacao: ISODate('2025-03-10'), usuario_id: 39, filmes_ids: [9, 16, 31, 40, 41, 42] },
  { _id: 40, titulo: 'Filmes de Musical', descricao: 'Musicais memoráveis', data_criacao: ISODate('2025-03-15'), usuario_id: 40, filmes_ids: [6, 10, 11, 12, 25, 26, 27, 33, 37] },
  { _id: 41, titulo: 'Filmes de Horror', descricao: 'Os filmes mais assustadores', data_criacao: ISODate('2025-03-20'), usuario_id: 41, filmes_ids: [17, 21, 50, 18, 20, 24] },
  { _id: 42, titulo: 'Filmes de Suspense', descricao: 'Suspense de primeira qualidade', data_criacao: ISODate('2025-03-25'), usuario_id: 42, filmes_ids: [2, 7, 18, 20, 21, 24, 29, 30, 32, 45, 50] },
  { _id: 43, titulo: 'Filmes de Artes Marciais', descricao: 'Ação com artes marciais', data_criacao: ISODate('2025-04-01'), usuario_id: 43, filmes_ids: [3, 4, 8, 9, 15, 16, 34, 35, 36, 44] },
  { _id: 44, titulo: 'Filmes de Espionagem Moderna', descricao: 'Thrillers de espionagem contemporâneos', data_criacao: ISODate('2025-04-05'), usuario_id: 44, filmes_ids: [2, 23, 32, 24, 45] },
  { _id: 45, titulo: 'Filmes de Viagem no Tempo', descricao: 'Filmes sobre viagem temporal', data_criacao: ISODate('2025-04-10'), usuario_id: 45, filmes_ids: [1, 2, 34, 35, 36] },
  { _id: 46, titulo: 'Filmes de Apocalipse', descricao: 'Filmes pós-apocalípticos', data_criacao: ISODate('2025-04-15'), usuario_id: 46, filmes_ids: [1, 2, 5, 18, 28, 29, 30, 32, 34, 35, 36, 49] },
  { _id: 47, titulo: 'Filmes de Mistério', descricao: 'Mistérios intrigantes', data_criacao: ISODate('2025-04-20'), usuario_id: 47, filmes_ids: [2, 7, 18, 20, 21, 24, 29, 30, 32, 45, 50] },
  { _id: 48, titulo: 'Filmes de Aventura Espacial', descricao: 'Aventuras no espaço', data_criacao: ISODate('2025-04-25'), usuario_id: 48, filmes_ids: [1, 2, 5, 13, 18, 28, 29, 30, 32, 34, 35, 36, 49] },
  { _id: 49, titulo: 'Filmes de Drama Familiar', descricao: 'Dramas sobre família', data_criacao: ISODate('2025-05-01'), usuario_id: 49, filmes_ids: [1, 6, 16, 19, 22, 31, 37, 38, 40, 41, 42, 43, 46, 47] },
  { _id: 50, titulo: 'Filmes de Ação e Comédia', descricao: 'Ação com toque de comédia', data_criacao: ISODate('2025-05-05'), usuario_id: 50, filmes_ids: [1, 2, 3, 7, 10, 19, 25, 34, 37, 40, 50] }
  ]);

  db.avaliacoes.insertMany([
  { _id: 1, nota: 9.5, data_avaliacao: ISODate('2023-01-20'), comentario: 'Filme incrível! A melhor ficção científica que já vi. A física e a emoção se misturam perfeitamente.', usuario_id: 1, filme_id: 1 },
  { _id: 2, nota: 8.7, data_avaliacao: ISODate('2023-01-25'), comentario: 'Mind-blowing! A complexidade do enredo é fascinante.', usuario_id: 1, filme_id: 2 },
  { _id: 3, nota: 7.8, data_avaliacao: ISODate('2023-02-10'), comentario: 'Bom filme, mas esperava mais do diretor.', usuario_id: 1, filme_id: 5 },
  { _id: 4, nota: 9.2, data_avaliacao: ISODate('2023-02-15'), comentario: 'Visualmente impressionante!', usuario_id: 1, filme_id: 28 },
  { _id: 5, nota: 8.5, data_avaliacao: ISODate('2023-03-01'), comentario: 'Sci-fi bem feito, recomendo!', usuario_id: 1, filme_id: 34 },
  { _id: 6, nota: 9.8, data_avaliacao: ISODate('2023-02-01'), comentario: 'O melhor filme de super-herói de todos os tempos. Heath Ledger foi perfeito!', usuario_id: 2, filme_id: 3 },
  { _id: 7, nota: 7.5, data_avaliacao: ISODate('2023-02-10'), comentario: 'Clássico do cinema de ação. Arnold no seu melhor!', usuario_id: 2, filme_id: 4 },
  { _id: 8, nota: 8.2, data_avaliacao: ISODate('2023-02-20'), comentario: 'Efeitos visuais impressionantes, história envolvente.', usuario_id: 2, filme_id: 5 },
  { _id: 9, nota: 6.9, data_avaliacao: ISODate('2023-03-05'), comentario: 'Filme longo demais, mas tem seus momentos.', usuario_id: 2, filme_id: 6 },
  { _id: 10, nota: 8.0, data_avaliacao: ISODate('2023-02-15'), comentario: 'Efeitos visuais impressionantes, história envolvente.', usuario_id: 3, filme_id: 5 },
  { _id: 11, nota: 9.1, data_avaliacao: ISODate('2023-02-20'), comentario: 'Drama épico e emocionante. Leonardo DiCaprio brilha!', usuario_id: 3, filme_id: 6 },
  { _id: 12, nota: 7.3, data_avaliacao: ISODate('2023-03-10'), comentario: 'Bom filme, mas não é o melhor do diretor.', usuario_id: 3, filme_id: 13 },
  { _id: 13, nota: 9.6, data_avaliacao: ISODate('2023-03-01'), comentario: 'Obra-prima do Tarantino. Diálogos geniais!', usuario_id: 4, filme_id: 7 },
  { _id: 14, nota: 8.4, data_avaliacao: ISODate('2023-03-05'), comentario: 'Violência estilizada e história envolvente.', usuario_id: 4, filme_id: 8 },
  { _id: 15, nota: 7.9, data_avaliacao: ISODate('2023-03-10'), comentario: 'Western moderno com toque Tarantino. Excelente!', usuario_id: 4, filme_id: 9 },
  { _id: 16, nota: 6.5, data_avaliacao: ISODate('2023-03-20'), comentario: 'Não gostei muito, muito violento para meu gosto.', usuario_id: 4, filme_id: 21 },
  { _id: 17, nota: 8.8, data_avaliacao: ISODate('2023-04-01'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 4, filme_id: 22 },
  { _id: 18, nota: 8.0, data_avaliacao: ISODate('2023-03-10'), comentario: 'Western moderno com toque Tarantino. Excelente!', usuario_id: 5, filme_id: 9 },
  { _id: 19, nota: 9.7, data_avaliacao: ISODate('2023-03-15'), comentario: 'A melhor trilogia de fantasia já feita. Perfeição absoluta!', usuario_id: 5, filme_id: 10 },
  { _id: 20, nota: 9.9, data_avaliacao: ISODate('2023-03-20'), comentario: 'Continuação épica e emocionante. Gollum é incrível!', usuario_id: 6, filme_id: 11 },
  { _id: 21, nota: 9.8, data_avaliacao: ISODate('2023-03-25'), comentario: 'Final perfeito para uma trilogia perfeita. Chorar é inevitável.', usuario_id: 6, filme_id: 12 },
  { _id: 22, nota: 8.3, data_avaliacao: ISODate('2023-04-05'), comentario: 'Bom filme de ação, entretenimento garantido.', usuario_id: 6, filme_id: 3 },
  { _id: 23, nota: 7.6, data_avaliacao: ISODate('2023-04-10'), comentario: 'Filme ok, mas não é memorável.', usuario_id: 6, filme_id: 15 },
  { _id: 24, nota: 9.0, data_avaliacao: ISODate('2023-04-01'), comentario: 'Spielberg no seu melhor. Dinossauros realistas e emocionantes!', usuario_id: 7, filme_id: 13 },
  { _id: 25, nota: 8.5, data_avaliacao: ISODate('2023-04-05'), comentario: 'Filme tocante que marcou gerações. E.T. é atemporal.', usuario_id: 7, filme_id: 14 },
  { _id: 26, nota: 7.2, data_avaliacao: ISODate('2023-04-15'), comentario: 'Aventura clássica, mas envelheceu um pouco.', usuario_id: 7, filme_id: 15 },
  { _id: 27, nota: 9.5, data_avaliacao: ISODate('2023-04-15'), comentario: 'Épico romano com atuação magistral de Russell Crowe.', usuario_id: 8, filme_id: 16 },
  { _id: 28, nota: 8.1, data_avaliacao: ISODate('2023-04-20'), comentario: 'Bom filme, mas não é o melhor do diretor.', usuario_id: 8, filme_id: 17 },
  { _id: 29, nota: 9.2, data_avaliacao: ISODate('2023-04-25'), comentario: 'Sci-fi noir atemporal. Harrison Ford e Rutger Hauer brilham!', usuario_id: 8, filme_id: 18 },
  { _id: 30, nota: 9.6, data_avaliacao: ISODate('2023-05-01'), comentario: 'Filme perturbador e genial. Edward Norton e Brad Pitt são perfeitos!', usuario_id: 8, filme_id: 19 },
  { _id: 31, nota: 7.8, data_avaliacao: ISODate('2023-05-10'), comentario: 'Suspense psicológico bem construído.', usuario_id: 8, filme_id: 20 },
  { _id: 32, nota: 9.0, data_avaliacao: ISODate('2023-04-20'), comentario: 'Terror espacial clássico. Sigourney Weaver é lendária!', usuario_id: 9, filme_id: 17 },
  { _id: 33, nota: 8.7, data_avaliacao: ISODate('2023-04-25'), comentario: 'Sci-fi noir atemporal. Harrison Ford e Rutger Hauer brilham!', usuario_id: 9, filme_id: 18 },
  { _id: 34, nota: 6.8, data_avaliacao: ISODate('2023-05-05'), comentario: 'Filme interessante, mas não me prendeu muito.', usuario_id: 9, filme_id: 20 },
  { _id: 35, nota: 8.9, data_avaliacao: ISODate('2023-05-15'), comentario: 'Thriller sombrio e inteligente. Brad Pitt e Morgan Freeman excelentes!', usuario_id: 9, filme_id: 21 },
  { _id: 36, nota: 9.0, data_avaliacao: ISODate('2023-05-01'), comentario: 'Filme perturbador e genial. Edward Norton e Brad Pitt são perfeitos!', usuario_id: 10, filme_id: 19 },
  { _id: 37, nota: 8.5, data_avaliacao: ISODate('2023-05-05'), comentario: 'Suspense psicológico bem construído. Ben Affleck surpreende!', usuario_id: 10, filme_id: 20 },
  { _id: 38, nota: 9.5, data_avaliacao: ISODate('2023-05-10'), comentario: 'Thriller sombrio e inteligente. Brad Pitt e Morgan Freeman excelentes!', usuario_id: 11, filme_id: 21 },
  { _id: 39, nota: 9.0, data_avaliacao: ISODate('2023-05-15'), comentario: 'Comédia negra sobre ganância. Leonardo DiCaprio está perfeito!', usuario_id: 11, filme_id: 22 },
  { _id: 40, nota: 7.4, data_avaliacao: ISODate('2023-05-25'), comentario: 'Filme longo, mas tem momentos interessantes.', usuario_id: 11, filme_id: 31 },
  { _id: 41, nota: 8.5, data_avaliacao: ISODate('2023-05-20'), comentario: 'Thriller policial tenso e bem dirigido.', usuario_id: 12, filme_id: 23 },
  { _id: 42, nota: 8.0, data_avaliacao: ISODate('2023-05-25'), comentario: 'Suspense psicológico com Leonardo DiCaprio. Final surpreendente!', usuario_id: 12, filme_id: 24 },
  { _id: 43, nota: 6.7, data_avaliacao: ISODate('2023-06-05'), comentario: 'Não gostei muito, muito confuso.', usuario_id: 12, filme_id: 2 },
  { _id: 44, nota: 8.9, data_avaliacao: ISODate('2023-06-10'), comentario: 'Bom filme de suspense.', usuario_id: 12, filme_id: 45 },
  { _id: 45, nota: 9.8, data_avaliacao: ISODate('2023-06-01'), comentario: 'O filme que mudou o cinema para sempre. Uma obra-prima!', usuario_id: 13, filme_id: 25 },
  { _id: 46, nota: 9.9, data_avaliacao: ISODate('2023-06-05'), comentario: 'O melhor filme da saga Star Wars. Imperdível!', usuario_id: 13, filme_id: 26 },
  { _id: 47, nota: 9.5, data_avaliacao: ISODate('2023-06-10'), comentario: 'Final épico da trilogia original. Luke Skywalker é icônico!', usuario_id: 13, filme_id: 27 },
  { _id: 48, nota: 8.2, data_avaliacao: ISODate('2023-06-15'), comentario: 'Boa adaptação do livro.', usuario_id: 13, filme_id: 28 },
  { _id: 49, nota: 7.6, data_avaliacao: ISODate('2023-06-20'), comentario: 'Filme interessante, mas esperava mais.', usuario_id: 13, filme_id: 29 },
  { _id: 50, nota: 9.5, data_avaliacao: ISODate('2023-06-10'), comentario: 'Final épico da trilogia original. Luke Skywalker é icônico!', usuario_id: 14, filme_id: 27 },
  { _id: 51, nota: 9.0, data_avaliacao: ISODate('2023-06-15'), comentario: 'Adaptação épica do livro. Visualmente deslumbrante!', usuario_id: 14, filme_id: 28 },
  { _id: 52, nota: 8.3, data_avaliacao: ISODate('2023-06-25'), comentario: 'Sequel digna do original. Ryan Gosling e Harrison Ford excelentes!', usuario_id: 14, filme_id: 30 },
  { _id: 53, nota: 9.5, data_avaliacao: ISODate('2023-06-20'), comentario: 'Sci-fi inteligente sobre comunicação. Amy Adams é perfeita!', usuario_id: 15, filme_id: 29 },
  { _id: 54, nota: 9.0, data_avaliacao: ISODate('2023-06-25'), comentario: 'Sequel digna do original. Ryan Gosling e Harrison Ford excelentes!', usuario_id: 15, filme_id: 30 },
  { _id: 55, nota: 8.1, data_avaliacao: ISODate('2023-07-05'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 15, filme_id: 32 },
  { _id: 56, nota: 7.9, data_avaliacao: ISODate('2023-07-10'), comentario: 'Filme ok, entretenimento leve.', usuario_id: 15, filme_id: 33 },
  { _id: 57, nota: 9.5, data_avaliacao: ISODate('2023-07-01'), comentario: 'Drama de guerra realista e emocionante. Tom Hanks é perfeito!', usuario_id: 16, filme_id: 31 },
  { _id: 58, nota: 8.5, data_avaliacao: ISODate('2023-07-05'), comentario: 'Sci-fi futurista com Tom Cruise. Efeitos visuais impressionantes!', usuario_id: 16, filme_id: 32 },
  { _id: 59, nota: 8.0, data_avaliacao: ISODate('2023-07-10'), comentario: 'Drama baseado em história real. Leonardo DiCaprio e Tom Hanks brilham!', usuario_id: 17, filme_id: 33 },
  { _id: 60, nota: 9.8, data_avaliacao: ISODate('2023-07-15'), comentario: 'O filme que revolucionou o cinema de ação. Keanu Reeves é icônico!', usuario_id: 17, filme_id: 34 },
  { _id: 61, nota: 7.5, data_avaliacao: ISODate('2023-07-25'), comentario: 'Boa continuação, mas o primeiro é melhor.', usuario_id: 17, filme_id: 35 },
  { _id: 62, nota: 8.5, data_avaliacao: ISODate('2023-07-20'), comentario: 'Continuação da saga Matrix. Ações espetaculares!', usuario_id: 18, filme_id: 35 },
  { _id: 63, nota: 8.0, data_avaliacao: ISODate('2023-07-25'), comentario: 'Final da trilogia Matrix. Visualmente impressionante!', usuario_id: 18, filme_id: 36 },
  { _id: 64, nota: 9.2, data_avaliacao: ISODate('2023-08-05'), comentario: 'O melhor filme de todos os tempos. Tim Robbins e Morgan Freeman são perfeitos!', usuario_id: 18, filme_id: 38 },
  { _id: 65, nota: 7.8, data_avaliacao: ISODate('2023-08-10'), comentario: 'Drama emocionante baseado em história real.', usuario_id: 18, filme_id: 39 },
  { _id: 66, nota: 9.5, data_avaliacao: ISODate('2023-08-01'), comentario: 'Drama emocionante com Tom Hanks. História inspiradora!', usuario_id: 19, filme_id: 37 },
  { _id: 67, nota: 9.9, data_avaliacao: ISODate('2023-08-05'), comentario: 'O melhor filme de todos os tempos. Tim Robbins e Morgan Freeman são perfeitos!', usuario_id: 19, filme_id: 38 },
  { _id: 68, nota: 8.5, data_avaliacao: ISODate('2023-08-10'), comentario: 'Drama emocionante baseado em história real.', usuario_id: 19, filme_id: 39 },
  { _id: 69, nota: 9.8, data_avaliacao: ISODate('2023-08-15'), comentario: 'Obra-prima do cinema. Marlon Brando e Al Pacino são lendários!', usuario_id: 19, filme_id: 40 },
  { _id: 70, nota: 8.2, data_avaliacao: ISODate('2023-08-20'), comentario: 'Boa continuação, mas o primeiro é melhor.', usuario_id: 19, filme_id: 41 },
  { _id: 71, nota: 9.8, data_avaliacao: ISODate('2023-08-15'), comentario: 'Obra-prima do cinema. Marlon Brando e Al Pacino são lendários!', usuario_id: 20, filme_id: 40 },
  { _id: 72, nota: 9.5, data_avaliacao: ISODate('2023-08-20'), comentario: 'Sequel perfeita. Al Pacino está no auge!', usuario_id: 20, filme_id: 41 },
  { _id: 73, nota: 7.0, data_avaliacao: ISODate('2023-08-25'), comentario: 'Final da trilogia. Não é tão bom quanto os anteriores, mas ainda é ótimo.', usuario_id: 20, filme_id: 42 },
  { _id: 74, nota: 9.5, data_avaliacao: ISODate('2023-08-20'), comentario: 'Sequel perfeita. Al Pacino está no auge!', usuario_id: 21, filme_id: 41 },
  { _id: 75, nota: 8.0, data_avaliacao: ISODate('2023-08-25'), comentario: 'Final da trilogia. Não é tão bom quanto os anteriores, mas ainda é ótimo.', usuario_id: 21, filme_id: 42 },
  { _id: 76, nota: 9.6, data_avaliacao: ISODate('2023-09-01'), comentario: 'Joaquin Phoenix está perfeito! Uma interpretação magistral do Coringa.', usuario_id: 21, filme_id: 43 },
  { _id: 77, nota: 8.4, data_avaliacao: ISODate('2023-09-10'), comentario: 'Mistério bem construído com Hugh Jackman e Christian Bale.', usuario_id: 21, filme_id: 45 },
  { _id: 78, nota: 9.6, data_avaliacao: ISODate('2023-09-01'), comentario: 'Joaquin Phoenix está perfeito! Uma interpretação magistral do Coringa.', usuario_id: 22, filme_id: 43 },
  { _id: 79, nota: 9.0, data_avaliacao: ISODate('2023-09-05'), comentario: 'Origem do Batman bem contada. Christian Bale é excelente!', usuario_id: 22, filme_id: 44 },
  { _id: 80, nota: 8.5, data_avaliacao: ISODate('2023-09-10'), comentario: 'Mistério bem construído com Hugh Jackman e Christian Bale.', usuario_id: 23, filme_id: 45 },
  { _id: 81, nota: 9.0, data_avaliacao: ISODate('2023-09-15'), comentario: 'Épico do Scorsese. Robert De Niro, Al Pacino e Joe Pesci juntos!', usuario_id: 23, filme_id: 46 },
  { _id: 82, nota: 7.7, data_avaliacao: ISODate('2023-09-20'), comentario: 'Filme longo demais, mas tem momentos bons.', usuario_id: 23, filme_id: 47 },
  { _id: 83, nota: 8.8, data_avaliacao: ISODate('2023-09-25'), comentario: 'Drama sobre a criação do Facebook. Jesse Eisenberg é perfeito como Zuckerberg!', usuario_id: 23, filme_id: 48 },
  { _id: 84, nota: 6.5, data_avaliacao: ISODate('2023-10-01'), comentario: 'Não gostei muito, muito técnico.', usuario_id: 23, filme_id: 49 },
  { _id: 85, nota: 9.5, data_avaliacao: ISODate('2023-09-20'), comentario: 'Drama de sobrevivência intenso. Leonardo DiCaprio está perfeito!', usuario_id: 24, filme_id: 47 },
  { _id: 86, nota: 8.5, data_avaliacao: ISODate('2023-09-25'), comentario: 'Drama sobre a criação do Facebook. Jesse Eisenberg é perfeito como Zuckerberg!', usuario_id: 24, filme_id: 48 },
  { _id: 87, nota: 7.2, data_avaliacao: ISODate('2023-10-05'), comentario: 'Sci-fi sobre sobrevivência em Marte. Matt Damon carrega o filme sozinho!', usuario_id: 24, filme_id: 49 },
  { _id: 88, nota: 8.0, data_avaliacao: ISODate('2023-10-01'), comentario: 'Sci-fi sobre sobrevivência em Marte. Matt Damon carrega o filme sozinho!', usuario_id: 25, filme_id: 49 },
  { _id: 89, nota: 9.5, data_avaliacao: ISODate('2023-10-05'), comentario: 'Thriller psicológico perfeito. Jodie Foster e Anthony Hopkins são lendários!', usuario_id: 25, filme_id: 50 },
  { _id: 90, nota: 8.3, data_avaliacao: ISODate('2023-10-10'), comentario: 'Reassistindo e continua sendo incrível!', usuario_id: 25, filme_id: 1 },
  { _id: 91, nota: 7.6, data_avaliacao: ISODate('2023-10-15'), comentario: 'Filme que envelheceu muito bem.', usuario_id: 25, filme_id: 7 },
  { _id: 92, nota: 9.0, data_avaliacao: ISODate('2023-10-10'), comentario: 'Reassistindo e continua sendo incrível!', usuario_id: 26, filme_id: 1 },
  { _id: 93, nota: 8.5, data_avaliacao: ISODate('2023-10-15'), comentario: 'Filme que envelheceu muito bem.', usuario_id: 26, filme_id: 7 },
  { _id: 94, nota: 9.5, data_avaliacao: ISODate('2023-10-20'), comentario: 'Uma das melhores trilogias já feitas!', usuario_id: 27, filme_id: 10 },
  { _id: 95, nota: 8.0, data_avaliacao: ISODate('2023-10-25'), comentario: 'Entretenimento puro. Muito divertido!', usuario_id: 27, filme_id: 13 },
  { _id: 96, nota: 7.8, data_avaliacao: ISODate('2023-11-05'), comentario: 'Bom filme, mas não é o melhor do Spielberg.', usuario_id: 27, filme_id: 14 },
  { _id: 97, nota: 8.9, data_avaliacao: ISODate('2023-11-10'), comentario: 'Aventura clássica que nunca envelhece.', usuario_id: 27, filme_id: 15 },
  { _id: 98, nota: 9.0, data_avaliacao: ISODate('2023-11-01'), comentario: 'Clássico que todo mundo deveria assistir.', usuario_id: 28, filme_id: 25 },
  { _id: 99, nota: 8.5, data_avaliacao: ISODate('2023-11-05'), comentario: 'Visualmente impressionante, história envolvente.', usuario_id: 28, filme_id: 28 },
  { _id: 100, nota: 7.3, data_avaliacao: ISODate('2023-11-10'), comentario: 'Boa adaptação, mas o livro é melhor.', usuario_id: 28, filme_id: 38 },
  { _id: 101, nota: 9.5, data_avaliacao: ISODate('2023-11-10'), comentario: 'Filme que me fez pensar muito. Excelente!', usuario_id: 29, filme_id: 29 },
  { _id: 102, nota: 8.0, data_avaliacao: ISODate('2023-11-15'), comentario: 'Boa adaptação, mas o livro é melhor.', usuario_id: 29, filme_id: 38 },
  { _id: 103, nota: 9.0, data_avaliacao: ISODate('2023-11-20'), comentario: 'Drama poderoso e emocionante.', usuario_id: 29, filme_id: 40 },
  { _id: 104, nota: 7.5, data_avaliacao: ISODate('2023-11-25'), comentario: 'Filme interessante, mas não é o melhor do diretor.', usuario_id: 29, filme_id: 32 },
  { _id: 105, nota: 8.7, data_avaliacao: ISODate('2023-12-01'), comentario: 'Bom filme de ficção científica.', usuario_id: 29, filme_id: 34 },
  { _id: 106, nota: 9.0, data_avaliacao: ISODate('2023-11-20'), comentario: 'Drama poderoso e emocionante.', usuario_id: 30, filme_id: 40 },
  { _id: 107, nota: 8.5, data_avaliacao: ISODate('2023-11-25'), comentario: 'Filme interessante, mas não é o melhor do diretor.', usuario_id: 30, filme_id: 32 },
  { _id: 108, nota: 9.9, data_avaliacao: ISODate('2023-12-01'), comentario: 'Perfeição absoluta! Não consigo encontrar defeitos.', usuario_id: 31, filme_id: 38 },
  { _id: 109, nota: 9.0, data_avaliacao: ISODate('2023-12-05'), comentario: 'Filme que marcou minha infância. Nostalgia pura!', usuario_id: 31, filme_id: 14 },
  { _id: 110, nota: 8.5, data_avaliacao: ISODate('2023-12-10'), comentario: 'Boa história, boa atuação. Recomendo!', usuario_id: 31, filme_id: 33 },
  { _id: 111, nota: 7.2, data_avaliacao: ISODate('2023-12-15'), comentario: 'Filme ok, mas não é memorável.', usuario_id: 31, filme_id: 15 },
  { _id: 112, nota: 9.5, data_avaliacao: ISODate('2023-12-15'), comentario: 'Matrix continua sendo revolucionário mesmo depois de tanto tempo!', usuario_id: 32, filme_id: 34 },
  { _id: 113, nota: 8.0, data_avaliacao: ISODate('2023-12-20'), comentario: 'Entretenimento garantido. Vale a pena assistir!', usuario_id: 32, filme_id: 5 },
  { _id: 114, nota: 7.8, data_avaliacao: ISODate('2023-12-25'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 32, filme_id: 6 },
  { _id: 115, nota: 9.0, data_avaliacao: ISODate('2023-12-20'), comentario: 'Filme épico que todo mundo deveria ver pelo menos uma vez.', usuario_id: 33, filme_id: 6 },
  { _id: 116, nota: 8.5, data_avaliacao: ISODate('2023-12-25'), comentario: 'Suspense bem construído. Me prendeu do início ao fim.', usuario_id: 33, filme_id: 21 },
  { _id: 117, nota: 9.0, data_avaliacao: ISODate('2023-12-30'), comentario: 'Drama intenso e bem dirigido.', usuario_id: 33, filme_id: 22 },
  { _id: 118, nota: 7.5, data_avaliacao: ISODate('2024-01-05'), comentario: 'Filme interessante, mas esperava mais.', usuario_id: 33, filme_id: 24 },
  { _id: 119, nota: 8.8, data_avaliacao: ISODate('2024-01-10'), comentario: 'Boa história, boa direção.', usuario_id: 33, filme_id: 31 },
  { _id: 120, nota: 9.5, data_avaliacao: ISODate('2024-01-20'), comentario: 'Obra-prima do cinema de ficção científica.', usuario_id: 34, filme_id: 18 },
  { _id: 121, nota: 8.5, data_avaliacao: ISODate('2024-01-25'), comentario: 'Boa adaptação, boa atuação.', usuario_id: 34, filme_id: 1 },
  { _id: 122, nota: 9.0, data_avaliacao: ISODate('2024-02-01'), comentario: 'Filme que superou minhas expectativas!', usuario_id: 35, filme_id: 43 },
  { _id: 123, nota: 8.0, data_avaliacao: ISODate('2024-02-05'), comentario: 'Entretenimento leve e divertido.', usuario_id: 35, filme_id: 13 },
  { _id: 124, nota: 9.5, data_avaliacao: ISODate('2024-02-10'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 35, filme_id: 19 },
  { _id: 125, nota: 7.6, data_avaliacao: ISODate('2024-02-15'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 35, filme_id: 20 },
  { _id: 126, nota: 8.5, data_avaliacao: ISODate('2024-02-15'), comentario: 'Drama bem feito, vale a pena assistir.', usuario_id: 36, filme_id: 37 },
  { _id: 127, nota: 9.0, data_avaliacao: ISODate('2024-02-20'), comentario: 'Filme que me fez refletir sobre muitas coisas.', usuario_id: 36, filme_id: 29 },
  { _id: 128, nota: 7.8, data_avaliacao: ISODate('2024-02-25'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 36, filme_id: 32 },
  { _id: 129, nota: 8.0, data_avaliacao: ISODate('2024-02-25'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 37, filme_id: 15 },
  { _id: 130, nota: 9.5, data_avaliacao: ISODate('2024-03-01'), comentario: 'Perfeição em forma de filme!', usuario_id: 37, filme_id: 40 },
  { _id: 131, nota: 8.5, data_avaliacao: ISODate('2024-03-05'), comentario: 'Boa continuação, mas o primeiro é melhor.', usuario_id: 38, filme_id: 41 },
  { _id: 132, nota: 9.0, data_avaliacao: ISODate('2024-03-10'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 38, filme_id: 50 },
  { _id: 133, nota: 7.5, data_avaliacao: ISODate('2024-03-15'), comentario: 'Filme interessante, mas não é o melhor do gênero.', usuario_id: 38, filme_id: 9 },
  { _id: 134, nota: 8.7, data_avaliacao: ISODate('2024-03-20'), comentario: 'Boa história, boa atuação.', usuario_id: 38, filme_id: 16 },
  { _id: 135, nota: 8.0, data_avaliacao: ISODate('2024-03-15'), comentario: 'Entretenimento garantido, mas nada especial.', usuario_id: 39, filme_id: 9 },
  { _id: 136, nota: 9.5, data_avaliacao: ISODate('2024-03-20'), comentario: 'Filme que me surpreendeu muito! Excelente!', usuario_id: 39, filme_id: 47 },
  { _id: 137, nota: 7.2, data_avaliacao: ISODate('2024-03-25'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 39, filme_id: 33 },
  { _id: 138, nota: 8.5, data_avaliacao: ISODate('2024-03-25'), comentario: 'Boa história, boa direção.', usuario_id: 40, filme_id: 16 },
  { _id: 139, nota: 9.0, data_avaliacao: ISODate('2024-04-01'), comentario: 'Drama poderoso e bem executado.', usuario_id: 40, filme_id: 31 },
  { _id: 140, nota: 8.0, data_avaliacao: ISODate('2024-04-05'), comentario: 'Filme interessante, mas não é o melhor do gênero.', usuario_id: 40, filme_id: 32 },
  { _id: 141, nota: 9.5, data_avaliacao: ISODate('2024-04-10'), comentario: 'Obra-prima que todo mundo deveria ver!', usuario_id: 40, filme_id: 38 },
  { _id: 142, nota: 7.8, data_avaliacao: ISODate('2024-04-15'), comentario: 'Boa adaptação do livro.', usuario_id: 40, filme_id: 28 },
  { _id: 143, nota: 8.0, data_avaliacao: ISODate('2024-04-05'), comentario: 'Filme interessante, mas não é o melhor do gênero.', usuario_id: 41, filme_id: 32 },
  { _id: 144, nota: 9.5, data_avaliacao: ISODate('2024-04-10'), comentario: 'Obra-prima que todo mundo deveria ver!', usuario_id: 41, filme_id: 38 },
  { _id: 145, nota: 8.5, data_avaliacao: ISODate('2024-04-15'), comentario: 'Boa adaptação do livro.', usuario_id: 42, filme_id: 28 },
  { _id: 146, nota: 9.0, data_avaliacao: ISODate('2024-04-20'), comentario: 'Filme que marcou gerações. Atemporal!', usuario_id: 42, filme_id: 25 },
  { _id: 147, nota: 8.0, data_avaliacao: ISODate('2024-04-25'), comentario: 'Entretenimento leve, mas divertido.', usuario_id: 42, filme_id: 33 },
  { _id: 148, nota: 7.5, data_avaliacao: ISODate('2024-05-01'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 42, filme_id: 13 },
  { _id: 149, nota: 9.5, data_avaliacao: ISODate('2024-05-01'), comentario: 'Um dos melhores filmes de ficção científica!', usuario_id: 43, filme_id: 2 },
  { _id: 150, nota: 8.5, data_avaliacao: ISODate('2024-05-05'), comentario: 'Drama bem construído e emocionante.', usuario_id: 43, filme_id: 6 },
  { _id: 151, nota: 7.8, data_avaliacao: ISODate('2024-05-10'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 43, filme_id: 14 },
  { _id: 152, nota: 9.0, data_avaliacao: ISODate('2024-05-10'), comentario: 'Filme que superou todas as expectativas!', usuario_id: 44, filme_id: 34 },
  { _id: 153, nota: 8.0, data_avaliacao: ISODate('2024-05-15'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 44, filme_id: 35 },
  { _id: 154, nota: 9.5, data_avaliacao: ISODate('2024-05-20'), comentario: 'Perfeição absoluta! Não tenho palavras.', usuario_id: 45, filme_id: 37 },
  { _id: 155, nota: 8.5, data_avaliacao: ISODate('2024-05-25'), comentario: 'Boa história, boa atuação.', usuario_id: 45, filme_id: 39 },
  { _id: 156, nota: 9.0, data_avaliacao: ISODate('2024-06-01'), comentario: 'Filme que me fez pensar muito.', usuario_id: 45, filme_id: 29 },
  { _id: 157, nota: 7.3, data_avaliacao: ISODate('2024-06-05'), comentario: 'Entretenimento garantido.', usuario_id: 45, filme_id: 5 },
  { _id: 158, nota: 8.0, data_avaliacao: ISODate('2024-06-05'), comentario: 'Entretenimento garantido.', usuario_id: 46, filme_id: 5 },
  { _id: 159, nota: 9.5, data_avaliacao: ISODate('2024-06-10'), comentario: 'Obra-prima do cinema!', usuario_id: 46, filme_id: 1 },
  { _id: 160, nota: 8.5, data_avaliacao: ISODate('2024-06-15'), comentario: 'Boa adaptação, vale a pena assistir.', usuario_id: 46, filme_id: 10 },
  { _id: 161, nota: 8.5, data_avaliacao: ISODate('2024-06-15'), comentario: 'Boa adaptação, vale a pena assistir.', usuario_id: 47, filme_id: 10 },
  { _id: 162, nota: 9.0, data_avaliacao: ISODate('2024-06-20'), comentario: 'Filme épico que todo mundo deveria ver!', usuario_id: 47, filme_id: 12 },
  { _id: 163, nota: 9.0, data_avaliacao: ISODate('2024-06-20'), comentario: 'Filme épico que todo mundo deveria ver!', usuario_id: 48, filme_id: 12 },
  { _id: 164, nota: 8.5, data_avaliacao: ISODate('2024-06-25'), comentario: 'Boa história, boa direção.', usuario_id: 48, filme_id: 11 },
  { _id: 165, nota: 7.8, data_avaliacao: ISODate('2024-07-01'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 48, filme_id: 8 },
  { _id: 166, nota: 9.2, data_avaliacao: ISODate('2024-07-05'), comentario: 'Filme que me surpreendeu muito!', usuario_id: 48, filme_id: 19 },
  { _id: 167, nota: 8.0, data_avaliacao: ISODate('2024-07-10'), comentario: 'Entretenimento garantido.', usuario_id: 48, filme_id: 13 },
  { _id: 168, nota: 8.0, data_avaliacao: ISODate('2024-07-10'), comentario: 'Entretenimento garantido.', usuario_id: 49, filme_id: 13 },
  { _id: 169, nota: 9.5, data_avaliacao: ISODate('2024-07-15'), comentario: 'Obra-prima que todo mundo deveria ver!', usuario_id: 49, filme_id: 38 },
  { _id: 170, nota: 7.5, data_avaliacao: ISODate('2024-07-20'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 49, filme_id: 20 },
  { _id: 171, nota: 9.0, data_avaliacao: ISODate('2024-07-20'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 50, filme_id: 50 },
  { _id: 172, nota: 8.5, data_avaliacao: ISODate('2024-07-25'), comentario: 'Boa história, boa atuação.', usuario_id: 50, filme_id: 21 },
  { _id: 173, nota: 7.8, data_avaliacao: ISODate('2024-08-01'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 50, filme_id: 23 },
  { _id: 174, nota: 8.9, data_avaliacao: ISODate('2024-08-05'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 50, filme_id: 24 },
  { _id: 175, nota: 8.5, data_avaliacao: ISODate('2024-08-10'), comentario: 'Boa história, boa atuação.', usuario_id: 51, filme_id: 16 },
  { _id: 176, nota: 7.5, data_avaliacao: ISODate('2024-08-15'), comentario: 'Filme ok, mas não é memorável.', usuario_id: 51, filme_id: 17 },
  { _id: 177, nota: 9.0, data_avaliacao: ISODate('2024-08-20'), comentario: 'Filme que superou minhas expectativas!', usuario_id: 52, filme_id: 34 },
  { _id: 178, nota: 8.5, data_avaliacao: ISODate('2024-08-25'), comentario: 'Boa história, boa direção.', usuario_id: 52, filme_id: 35 },
  { _id: 179, nota: 7.2, data_avaliacao: ISODate('2024-09-01'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 52, filme_id: 36 },
  { _id: 180, nota: 8.0, data_avaliacao: ISODate('2024-09-05'), comentario: 'Entretenimento garantido.', usuario_id: 53, filme_id: 5 },
  { _id: 181, nota: 9.5, data_avaliacao: ISODate('2024-09-10'), comentario: 'Obra-prima do cinema!', usuario_id: 53, filme_id: 1 },
  { _id: 182, nota: 8.5, data_avaliacao: ISODate('2024-09-15'), comentario: 'Boa adaptação, vale a pena assistir.', usuario_id: 53, filme_id: 10 },
  { _id: 183, nota: 7.8, data_avaliacao: ISODate('2024-09-20'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 53, filme_id: 15 },
  { _id: 184, nota: 9.0, data_avaliacao: ISODate('2024-09-25'), comentario: 'Filme épico que todo mundo deveria ver!', usuario_id: 54, filme_id: 12 },
  { _id: 185, nota: 8.5, data_avaliacao: ISODate('2024-10-01'), comentario: 'Boa história, boa atuação.', usuario_id: 54, filme_id: 11 },
  { _id: 186, nota: 8.5, data_avaliacao: ISODate('2024-10-05'), comentario: 'Boa história, boa atuação.', usuario_id: 55, filme_id: 33 },
  { _id: 187, nota: 9.0, data_avaliacao: ISODate('2024-10-10'), comentario: 'Filme que me fez pensar muito.', usuario_id: 55, filme_id: 29 },
  { _id: 188, nota: 7.5, data_avaliacao: ISODate('2024-10-15'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 55, filme_id: 20 },
  { _id: 189, nota: 8.8, data_avaliacao: ISODate('2024-10-20'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 55, filme_id: 24 },
  { _id: 190, nota: 6.5, data_avaliacao: ISODate('2024-10-25'), comentario: 'Não gostei muito, muito lento.', usuario_id: 55, filme_id: 39 },
  { _id: 191, nota: 8.0, data_avaliacao: ISODate('2024-11-01'), comentario: 'Entretenimento garantido.', usuario_id: 56, filme_id: 13 },
  { _id: 192, nota: 9.5, data_avaliacao: ISODate('2024-11-05'), comentario: 'Obra-prima que todo mundo deveria ver!', usuario_id: 56, filme_id: 38 },
  { _id: 193, nota: 7.2, data_avaliacao: ISODate('2024-11-10'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 56, filme_id: 14 },
  { _id: 194, nota: 8.5, data_avaliacao: ISODate('2024-11-15'), comentario: 'Boa história, boa atuação.', usuario_id: 57, filme_id: 37 },
  { _id: 195, nota: 9.0, data_avaliacao: ISODate('2024-11-20'), comentario: 'Filme que me fez refletir sobre muitas coisas.', usuario_id: 57, filme_id: 29 },
  { _id: 196, nota: 7.8, data_avaliacao: ISODate('2024-11-25'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 57, filme_id: 32 },
  { _id: 197, nota: 8.9, data_avaliacao: ISODate('2024-12-01'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 57, filme_id: 30 },
  { _id: 198, nota: 8.0, data_avaliacao: ISODate('2024-12-05'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 58, filme_id: 15 },
  { _id: 199, nota: 9.5, data_avaliacao: ISODate('2024-12-10'), comentario: 'Perfeição em forma de filme!', usuario_id: 58, filme_id: 40 },
  { _id: 200, nota: 8.5, data_avaliacao: ISODate('2024-12-15'), comentario: 'Boa continuação, mas o primeiro é melhor.', usuario_id: 59, filme_id: 41 },
  { _id: 201, nota: 9.0, data_avaliacao: ISODate('2024-12-20'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 59, filme_id: 50 },
  { _id: 202, nota: 7.5, data_avaliacao: ISODate('2024-12-25'), comentario: 'Filme interessante, mas não é o melhor do gênero.', usuario_id: 59, filme_id: 9 },
  { _id: 203, nota: 8.0, data_avaliacao: ISODate('2024-12-25'), comentario: 'Entretenimento garantido, mas nada especial.', usuario_id: 60, filme_id: 9 },
  { _id: 204, nota: 9.5, data_avaliacao: ISODate('2025-01-01'), comentario: 'Filme que me surpreendeu muito! Excelente!', usuario_id: 60, filme_id: 47 },
  { _id: 205, nota: 7.2, data_avaliacao: ISODate('2025-01-05'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 60, filme_id: 33 },
  { _id: 206, nota: 8.7, data_avaliacao: ISODate('2025-01-10'), comentario: 'Boa história, boa atuação.', usuario_id: 60, filme_id: 16 },
  { _id: 207, nota: 8.5, data_avaliacao: ISODate('2025-01-15'), comentario: 'Boa história, boa direção.', usuario_id: 61, filme_id: 16 },
  { _id: 208, nota: 9.0, data_avaliacao: ISODate('2025-01-20'), comentario: 'Drama poderoso e bem executado.', usuario_id: 61, filme_id: 31 },
  { _id: 209, nota: 8.0, data_avaliacao: ISODate('2025-01-25'), comentario: 'Filme interessante, mas não é o melhor do gênero.', usuario_id: 62, filme_id: 32 },
  { _id: 210, nota: 9.5, data_avaliacao: ISODate('2025-02-01'), comentario: 'Obra-prima que todo mundo deveria ver!', usuario_id: 62, filme_id: 38 },
  { _id: 211, nota: 7.8, data_avaliacao: ISODate('2025-02-05'), comentario: 'Boa adaptação do livro.', usuario_id: 62, filme_id: 28 },
  { _id: 212, nota: 8.9, data_avaliacao: ISODate('2025-02-10'), comentario: 'Filme que marcou gerações. Atemporal!', usuario_id: 62, filme_id: 25 },
  { _id: 213, nota: 6.8, data_avaliacao: ISODate('2025-02-15'), comentario: 'Não gostei muito, muito confuso.', usuario_id: 62, filme_id: 2 },
  { _id: 214, nota: 8.0, data_avaliacao: ISODate('2025-02-20'), comentario: 'Entretenimento leve, mas divertido.', usuario_id: 63, filme_id: 33 },
  { _id: 215, nota: 9.5, data_avaliacao: ISODate('2025-02-25'), comentario: 'Um dos melhores filmes de ficção científica!', usuario_id: 63, filme_id: 2 },
  { _id: 216, nota: 7.5, data_avaliacao: ISODate('2025-03-01'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 63, filme_id: 13 },
  { _id: 217, nota: 8.5, data_avaliacao: ISODate('2025-03-05'), comentario: 'Drama bem construído e emocionante.', usuario_id: 64, filme_id: 6 },
  { _id: 218, nota: 9.0, data_avaliacao: ISODate('2025-03-10'), comentario: 'Filme que superou todas as expectativas!', usuario_id: 64, filme_id: 34 },
  { _id: 219, nota: 7.8, data_avaliacao: ISODate('2025-03-15'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 64, filme_id: 35 },
  { _id: 220, nota: 8.9, data_avaliacao: ISODate('2025-03-20'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 64, filme_id: 36 },
  { _id: 221, nota: 9.5, data_avaliacao: ISODate('2025-03-25'), comentario: 'Perfeição absoluta! Não tenho palavras.', usuario_id: 65, filme_id: 37 },
  { _id: 222, nota: 8.5, data_avaliacao: ISODate('2025-04-01'), comentario: 'Boa história, boa atuação.', usuario_id: 65, filme_id: 39 },
  { _id: 223, nota: 9.0, data_avaliacao: ISODate('2025-04-05'), comentario: 'Filme que me fez pensar muito.', usuario_id: 66, filme_id: 29 },
  { _id: 224, nota: 7.5, data_avaliacao: ISODate('2025-04-10'), comentario: 'Entretenimento garantido.', usuario_id: 66, filme_id: 5 },
  { _id: 225, nota: 8.8, data_avaliacao: ISODate('2025-04-15'), comentario: 'Boa história, boa direção.', usuario_id: 66, filme_id: 1 },
  { _id: 226, nota: 8.0, data_avaliacao: ISODate('2025-04-20'), comentario: 'Boa adaptação, vale a pena assistir.', usuario_id: 67, filme_id: 10 },
  { _id: 227, nota: 9.5, data_avaliacao: ISODate('2025-04-25'), comentario: 'Obra-prima do cinema!', usuario_id: 67, filme_id: 1 },
  { _id: 228, nota: 7.8, data_avaliacao: ISODate('2025-05-01'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 67, filme_id: 12 },
  { _id: 229, nota: 8.9, data_avaliacao: ISODate('2025-05-05'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 67, filme_id: 11 },
  { _id: 230, nota: 8.5, data_avaliacao: ISODate('2025-05-10'), comentario: 'Boa história, boa atuação.', usuario_id: 68, filme_id: 16 },
  { _id: 231, nota: 7.5, data_avaliacao: ISODate('2025-05-15'), comentario: 'Filme ok, mas não é memorável.', usuario_id: 68, filme_id: 17 },
  { _id: 232, nota: 9.0, data_avaliacao: ISODate('2025-05-20'), comentario: 'Filme que superou minhas expectativas!', usuario_id: 69, filme_id: 34 },
  { _id: 233, nota: 8.5, data_avaliacao: ISODate('2025-05-25'), comentario: 'Boa história, boa direção.', usuario_id: 69, filme_id: 35 },
  { _id: 234, nota: 7.2, data_avaliacao: ISODate('2025-06-01'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 69, filme_id: 36 },
  { _id: 235, nota: 8.8, data_avaliacao: ISODate('2025-06-05'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 69, filme_id: 19 },
  { _id: 236, nota: 6.5, data_avaliacao: ISODate('2025-06-10'), comentario: 'Não gostei muito, muito lento.', usuario_id: 69, filme_id: 39 },
  { _id: 237, nota: 8.0, data_avaliacao: ISODate('2025-06-15'), comentario: 'Entretenimento garantido.', usuario_id: 70, filme_id: 5 },
  { _id: 238, nota: 9.5, data_avaliacao: ISODate('2025-06-20'), comentario: 'Obra-prima do cinema!', usuario_id: 70, filme_id: 1 },
  { _id: 239, nota: 7.8, data_avaliacao: ISODate('2025-06-25'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 70, filme_id: 15 },
  { _id: 240, nota: 8.5, data_avaliacao: ISODate('2025-07-01'), comentario: 'Boa adaptação, vale a pena assistir.', usuario_id: 71, filme_id: 10 },
  { _id: 241, nota: 9.0, data_avaliacao: ISODate('2025-07-05'), comentario: 'Filme épico que todo mundo deveria ver!', usuario_id: 71, filme_id: 12 },
  { _id: 242, nota: 7.5, data_avaliacao: ISODate('2025-07-10'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 71, filme_id: 11 },
  { _id: 243, nota: 8.9, data_avaliacao: ISODate('2025-07-15'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 71, filme_id: 13 },
  { _id: 244, nota: 8.0, data_avaliacao: ISODate('2025-07-20'), comentario: 'Boa história, boa atuação.', usuario_id: 72, filme_id: 33 },
  { _id: 245, nota: 9.5, data_avaliacao: ISODate('2025-07-25'), comentario: 'Obra-prima que todo mundo deveria ver!', usuario_id: 72, filme_id: 38 },
  { _id: 246, nota: 9.0, data_avaliacao: ISODate('2025-08-01'), comentario: 'Filme que me fez pensar muito.', usuario_id: 73, filme_id: 29 },
  { _id: 247, nota: 8.5, data_avaliacao: ISODate('2025-08-05'), comentario: 'Boa história, boa atuação.', usuario_id: 73, filme_id: 37 },
  { _id: 248, nota: 7.2, data_avaliacao: ISODate('2025-08-10'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 73, filme_id: 32 },
  { _id: 249, nota: 8.0, data_avaliacao: ISODate('2025-08-15'), comentario: 'Entretenimento garantido.', usuario_id: 74, filme_id: 13 },
  { _id: 250, nota: 9.5, data_avaliacao: ISODate('2025-08-20'), comentario: 'Obra-prima do cinema!', usuario_id: 74, filme_id: 1 },
  { _id: 251, nota: 7.8, data_avaliacao: ISODate('2025-08-25'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 74, filme_id: 15 },
  { _id: 252, nota: 8.9, data_avaliacao: ISODate('2025-09-01'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 74, filme_id: 25 },
  { _id: 253, nota: 8.5, data_avaliacao: ISODate('2025-09-05'), comentario: 'Boa história, boa atuação.', usuario_id: 75, filme_id: 16 },
  { _id: 254, nota: 7.5, data_avaliacao: ISODate('2025-09-10'), comentario: 'Filme ok, mas não é memorável.', usuario_id: 75, filme_id: 17 },
  { _id: 255, nota: 9.0, data_avaliacao: ISODate('2025-09-15'), comentario: 'Filme que superou minhas expectativas!', usuario_id: 76, filme_id: 34 },
  { _id: 256, nota: 8.5, data_avaliacao: ISODate('2025-09-20'), comentario: 'Boa história, boa direção.', usuario_id: 76, filme_id: 35 },
  { _id: 257, nota: 7.2, data_avaliacao: ISODate('2025-09-25'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 76, filme_id: 36 },
  { _id: 258, nota: 8.8, data_avaliacao: ISODate('2025-10-01'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 76, filme_id: 19 },
  { _id: 259, nota: 6.8, data_avaliacao: ISODate('2025-10-05'), comentario: 'Não gostei muito, muito confuso.', usuario_id: 76, filme_id: 2 },
  { _id: 260, nota: 8.0, data_avaliacao: ISODate('2025-10-10'), comentario: 'Entretenimento garantido.', usuario_id: 77, filme_id: 5 },
  { _id: 261, nota: 9.5, data_avaliacao: ISODate('2025-10-15'), comentario: 'Obra-prima do cinema!', usuario_id: 77, filme_id: 1 },
  { _id: 262, nota: 7.8, data_avaliacao: ISODate('2025-10-20'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 77, filme_id: 15 },
  { _id: 263, nota: 8.5, data_avaliacao: ISODate('2025-10-25'), comentario: 'Boa adaptação, vale a pena assistir.', usuario_id: 78, filme_id: 10 },
  { _id: 264, nota: 9.0, data_avaliacao: ISODate('2025-11-01'), comentario: 'Filme épico que todo mundo deveria ver!', usuario_id: 78, filme_id: 12 },
  { _id: 265, nota: 7.5, data_avaliacao: ISODate('2025-11-05'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 78, filme_id: 11 },
  { _id: 266, nota: 8.9, data_avaliacao: ISODate('2025-11-10'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 78, filme_id: 13 },
  { _id: 267, nota: 8.0, data_avaliacao: ISODate('2025-11-15'), comentario: 'Boa história, boa atuação.', usuario_id: 79, filme_id: 33 },
  { _id: 268, nota: 9.5, data_avaliacao: ISODate('2025-11-20'), comentario: 'Obra-prima que todo mundo deveria ver!', usuario_id: 79, filme_id: 38 },
  { _id: 269, nota: 9.0, data_avaliacao: ISODate('2025-11-25'), comentario: 'Filme que me fez pensar muito.', usuario_id: 80, filme_id: 29 },
  { _id: 270, nota: 8.5, data_avaliacao: ISODate('2025-12-01'), comentario: 'Boa história, boa atuação.', usuario_id: 80, filme_id: 37 },
  { _id: 271, nota: 7.2, data_avaliacao: ISODate('2025-12-05'), comentario: 'Bom filme, mas esperava mais.', usuario_id: 80, filme_id: 32 },
  { _id: 272, nota: 8.2, data_avaliacao: ISODate('2023-04-28'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 12, filme_id: 55 },
  { _id: 273, nota: 6.5, data_avaliacao: ISODate('2023-02-25'), comentario: 'Perfeição absoluta!', usuario_id: 56, filme_id: 297 },
  { _id: 274, nota: 9.2, data_avaliacao: ISODate('2024-06-01'), comentario: 'Recomendo!', usuario_id: 59, filme_id: 265 },
  { _id: 275, nota: 7.0, data_avaliacao: ISODate('2023-01-08'), comentario: 'Ação de primeira qualidade.', usuario_id: 68, filme_id: 201 },
  { _id: 276, nota: 6.7, data_avaliacao: ISODate('2023-08-12'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 29, filme_id: 10 },
  { _id: 277, nota: 8.4, data_avaliacao: ISODate('2025-05-17'), comentario: 'Recomendo!', usuario_id: 79, filme_id: 76 },
  { _id: 278, nota: 8.0, data_avaliacao: ISODate('2023-10-11'), comentario: 'Thriller bem construído.', usuario_id: 77, filme_id: 53 },
  { _id: 279, nota: 9.9, data_avaliacao: ISODate('2025-03-20'), comentario: 'Boa história, boa atuação.', usuario_id: 71, filme_id: 241 },
  { _id: 280, nota: 7.1, data_avaliacao: ISODate('2024-08-30'), comentario: 'Boa adaptação do livro.', usuario_id: 13, filme_id: 213 },
  { _id: 281, nota: 8.3, data_avaliacao: ISODate('2024-06-17'), comentario: 'Boa adaptação do livro.', usuario_id: 41, filme_id: 89 },
  { _id: 282, nota: 7.8, data_avaliacao: ISODate('2023-04-14'), comentario: 'Drama poderoso e emocionante.', usuario_id: 53, filme_id: 73 },
  { _id: 283, nota: 9.4, data_avaliacao: ISODate('2024-10-05'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 37, filme_id: 21 },
  { _id: 284, nota: 8.8, data_avaliacao: ISODate('2024-10-25'), comentario: 'Ação de primeira qualidade.', usuario_id: 20, filme_id: 267 },
  { _id: 285, nota: 6.3, data_avaliacao: ISODate('2023-07-26'), comentario: 'Perfeição absoluta!', usuario_id: 54, filme_id: 88 },
  { _id: 286, nota: 8.9, data_avaliacao: ISODate('2024-08-26'), comentario: 'História envolvente.', usuario_id: 67, filme_id: 280 },
  { _id: 287, nota: 6.8, data_avaliacao: ISODate('2025-11-08'), comentario: 'Filme incrível!', usuario_id: 20, filme_id: 138 },
  { _id: 288, nota: 9.6, data_avaliacao: ISODate('2024-01-17'), comentario: 'Suspense envolvente.', usuario_id: 6, filme_id: 146 },
  { _id: 289, nota: 6.8, data_avaliacao: ISODate('2025-08-04'), comentario: 'História envolvente.', usuario_id: 19, filme_id: 72 },
  { _id: 290, nota: 6.5, data_avaliacao: ISODate('2025-09-26'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 34, filme_id: 159 },
  { _id: 291, nota: 7.1, data_avaliacao: ISODate('2024-04-15'), comentario: 'Entretenimento garantido.', usuario_id: 30, filme_id: 281 },
  { _id: 292, nota: 9.4, data_avaliacao: ISODate('2024-09-26'), comentario: 'História envolvente.', usuario_id: 14, filme_id: 53 },
  { _id: 293, nota: 6.3, data_avaliacao: ISODate('2023-06-17'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 50, filme_id: 186 },
  { _id: 294, nota: 8.9, data_avaliacao: ISODate('2023-06-15'), comentario: 'Filme incrível!', usuario_id: 8, filme_id: 241 },
  { _id: 295, nota: 6.2, data_avaliacao: ISODate('2025-09-28'), comentario: 'Obra-prima do cinema!', usuario_id: 21, filme_id: 20 },
  { _id: 296, nota: 8.1, data_avaliacao: ISODate('2023-08-28'), comentario: 'Visualmente deslumbrante.', usuario_id: 23, filme_id: 212 },
  { _id: 297, nota: 6.7, data_avaliacao: ISODate('2025-04-19'), comentario: 'Perfeição absoluta!', usuario_id: 6, filme_id: 87 },
  { _id: 298, nota: 9.6, data_avaliacao: ISODate('2025-02-27'), comentario: 'Thriller bem construído.', usuario_id: 23, filme_id: 139 },
  { _id: 299, nota: 6.1, data_avaliacao: ISODate('2023-11-25'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 57, filme_id: 37 },
  { _id: 300, nota: 6.4, data_avaliacao: ISODate('2025-08-26'), comentario: 'Narrativa envolvente.', usuario_id: 67, filme_id: 67 },
  { _id: 301, nota: 7.9, data_avaliacao: ISODate('2024-05-23'), comentario: 'Recomendo!', usuario_id: 43, filme_id: 52 },
  { _id: 302, nota: 9.6, data_avaliacao: ISODate('2023-07-29'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 30, filme_id: 189 },
  { _id: 303, nota: 6.5, data_avaliacao: ISODate('2025-07-02'), comentario: 'Filme que marcou gerações.', usuario_id: 42, filme_id: 105 },
  { _id: 304, nota: 9.3, data_avaliacao: ISODate('2025-02-07'), comentario: 'Filme que marcou gerações.', usuario_id: 8, filme_id: 187 },
  { _id: 305, nota: 8.7, data_avaliacao: ISODate('2023-03-21'), comentario: 'Muito bom!', usuario_id: 23, filme_id: 248 },
  { _id: 306, nota: 6.9, data_avaliacao: ISODate('2024-05-30'), comentario: 'Atuações memoráveis.', usuario_id: 64, filme_id: 141 },
  { _id: 307, nota: 7.3, data_avaliacao: ISODate('2025-03-10'), comentario: 'Atuações memoráveis.', usuario_id: 58, filme_id: 122 },
  { _id: 308, nota: 6.7, data_avaliacao: ISODate('2023-02-18'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 56, filme_id: 6 },
  { _id: 309, nota: 6.5, data_avaliacao: ISODate('2024-12-17'), comentario: 'Filme que marcou gerações.', usuario_id: 74, filme_id: 256 },
  { _id: 310, nota: 8.2, data_avaliacao: ISODate('2023-05-14'), comentario: 'História envolvente.', usuario_id: 2, filme_id: 1 },
  { _id: 311, nota: 9.0, data_avaliacao: ISODate('2025-12-11'), comentario: 'Thriller bem construído.', usuario_id: 78, filme_id: 120 },
  { _id: 312, nota: 9.9, data_avaliacao: ISODate('2024-11-12'), comentario: 'Superou minhas expectativas!', usuario_id: 6, filme_id: 79 },
  { _id: 313, nota: 9.2, data_avaliacao: ISODate('2025-01-10'), comentario: 'Entretenimento garantido.', usuario_id: 24, filme_id: 277 },
  { _id: 314, nota: 6.3, data_avaliacao: ISODate('2024-12-30'), comentario: 'Boa adaptação do livro.', usuario_id: 49, filme_id: 70 },
  { _id: 315, nota: 9.4, data_avaliacao: ISODate('2024-09-13'), comentario: 'Filme épico!', usuario_id: 77, filme_id: 160 },
  { _id: 316, nota: 7.7, data_avaliacao: ISODate('2024-05-25'), comentario: 'Filme incrível!', usuario_id: 53, filme_id: 72 },
  { _id: 317, nota: 6.6, data_avaliacao: ISODate('2025-03-17'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 30, filme_id: 144 },
  { _id: 318, nota: 8.1, data_avaliacao: ISODate('2024-11-04'), comentario: 'Boa história, boa atuação.', usuario_id: 38, filme_id: 13 },
  { _id: 319, nota: 6.9, data_avaliacao: ISODate('2025-09-17'), comentario: 'Recomendo!', usuario_id: 64, filme_id: 186 },
  { _id: 320, nota: 6.7, data_avaliacao: ISODate('2024-06-26'), comentario: 'Obra-prima do cinema!', usuario_id: 64, filme_id: 218 },
  { _id: 321, nota: 7.7, data_avaliacao: ISODate('2025-02-23'), comentario: 'Obra-prima do cinema!', usuario_id: 70, filme_id: 2 },
  { _id: 322, nota: 8.8, data_avaliacao: ISODate('2024-09-21'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 47, filme_id: 190 },
  { _id: 323, nota: 8.8, data_avaliacao: ISODate('2023-01-21'), comentario: 'Ação de primeira qualidade.', usuario_id: 75, filme_id: 30 },
  { _id: 324, nota: 6.2, data_avaliacao: ISODate('2023-01-18'), comentario: 'Boa adaptação do livro.', usuario_id: 22, filme_id: 108 },
  { _id: 325, nota: 6.6, data_avaliacao: ISODate('2024-07-02'), comentario: 'Thriller bem construído.', usuario_id: 57, filme_id: 15 },
  { _id: 326, nota: 9.4, data_avaliacao: ISODate('2023-05-20'), comentario: 'Boa história, boa atuação.', usuario_id: 58, filme_id: 252 },
  { _id: 327, nota: 6.5, data_avaliacao: ISODate('2024-06-03'), comentario: 'Atuações memoráveis.', usuario_id: 23, filme_id: 117 },
  { _id: 328, nota: 7.8, data_avaliacao: ISODate('2024-09-28'), comentario: 'Obra-prima do cinema!', usuario_id: 1, filme_id: 300 },
  { _id: 329, nota: 8.4, data_avaliacao: ISODate('2023-03-26'), comentario: 'Comédia divertida.', usuario_id: 17, filme_id: 224 },
  { _id: 330, nota: 6.7, data_avaliacao: ISODate('2025-09-18'), comentario: 'Suspense envolvente.', usuario_id: 51, filme_id: 86 },
  { _id: 331, nota: 8.6, data_avaliacao: ISODate('2023-01-21'), comentario: 'Narrativa envolvente.', usuario_id: 79, filme_id: 34 },
  { _id: 332, nota: 7.0, data_avaliacao: ISODate('2024-07-14'), comentario: 'Boa história, boa atuação.', usuario_id: 68, filme_id: 238 },
  { _id: 333, nota: 9.5, data_avaliacao: ISODate('2024-10-30'), comentario: 'Superou minhas expectativas!', usuario_id: 13, filme_id: 159 },
  { _id: 334, nota: 6.6, data_avaliacao: ISODate('2024-09-12'), comentario: 'Obra-prima do cinema!', usuario_id: 20, filme_id: 140 },
  { _id: 335, nota: 6.9, data_avaliacao: ISODate('2024-03-17'), comentario: 'Visualmente deslumbrante.', usuario_id: 2, filme_id: 145 },
  { _id: 336, nota: 8.2, data_avaliacao: ISODate('2023-08-10'), comentario: 'Perfeição absoluta!', usuario_id: 60, filme_id: 177 },
  { _id: 337, nota: 9.9, data_avaliacao: ISODate('2024-03-04'), comentario: 'Filme que marcou gerações.', usuario_id: 64, filme_id: 106 },
  { _id: 338, nota: 9.1, data_avaliacao: ISODate('2023-01-14'), comentario: 'Suspense envolvente.', usuario_id: 72, filme_id: 167 },
  { _id: 339, nota: 8.3, data_avaliacao: ISODate('2025-11-12'), comentario: 'Filme que marcou gerações.', usuario_id: 67, filme_id: 274 },
  { _id: 340, nota: 6.0, data_avaliacao: ISODate('2024-11-30'), comentario: 'Boa adaptação do livro.', usuario_id: 49, filme_id: 217 },
  { _id: 341, nota: 6.0, data_avaliacao: ISODate('2025-10-07'), comentario: 'Visualmente deslumbrante.', usuario_id: 14, filme_id: 187 },
  { _id: 342, nota: 6.3, data_avaliacao: ISODate('2025-06-09'), comentario: 'Perfeição absoluta!', usuario_id: 72, filme_id: 19 },
  { _id: 343, nota: 8.7, data_avaliacao: ISODate('2023-01-22'), comentario: 'Drama bem construído.', usuario_id: 54, filme_id: 256 },
  { _id: 344, nota: 9.3, data_avaliacao: ISODate('2025-12-19'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 67, filme_id: 16 },
  { _id: 345, nota: 7.1, data_avaliacao: ISODate('2025-11-22'), comentario: 'Perfeição absoluta!', usuario_id: 10, filme_id: 6 },
  { _id: 346, nota: 8.8, data_avaliacao: ISODate('2025-09-12'), comentario: 'Narrativa envolvente.', usuario_id: 37, filme_id: 35 },
  { _id: 347, nota: 9.6, data_avaliacao: ISODate('2024-12-12'), comentario: 'Boa história, boa atuação.', usuario_id: 77, filme_id: 288 },
  { _id: 348, nota: 9.0, data_avaliacao: ISODate('2023-06-24'), comentario: 'Ação de primeira qualidade.', usuario_id: 5, filme_id: 13 },
  { _id: 349, nota: 9.1, data_avaliacao: ISODate('2024-11-10'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 3, filme_id: 245 },
  { _id: 350, nota: 9.4, data_avaliacao: ISODate('2023-08-17'), comentario: 'Visualmente deslumbrante.', usuario_id: 14, filme_id: 91 },
  { _id: 351, nota: 7.6, data_avaliacao: ISODate('2023-01-25'), comentario: 'Filme épico!', usuario_id: 35, filme_id: 230 },
  { _id: 352, nota: 6.0, data_avaliacao: ISODate('2024-11-29'), comentario: 'Comédia divertida.', usuario_id: 7, filme_id: 290 },
  { _id: 353, nota: 9.0, data_avaliacao: ISODate('2023-09-30'), comentario: 'Comédia divertida.', usuario_id: 31, filme_id: 288 },
  { _id: 354, nota: 6.3, data_avaliacao: ISODate('2023-05-30'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 13, filme_id: 94 },
  { _id: 355, nota: 9.8, data_avaliacao: ISODate('2025-12-07'), comentario: 'História envolvente.', usuario_id: 55, filme_id: 175 },
  { _id: 356, nota: 8.4, data_avaliacao: ISODate('2023-05-12'), comentario: 'Excelente produção!', usuario_id: 7, filme_id: 259 },
  { _id: 357, nota: 9.5, data_avaliacao: ISODate('2024-05-13'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 34, filme_id: 282 },
  { _id: 358, nota: 10.0, data_avaliacao: ISODate('2025-05-05'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 77, filme_id: 196 },
  { _id: 359, nota: 7.4, data_avaliacao: ISODate('2025-10-05'), comentario: 'Filme incrível!', usuario_id: 5, filme_id: 194 },
  { _id: 360, nota: 9.1, data_avaliacao: ISODate('2024-07-09'), comentario: 'Filme que marcou gerações.', usuario_id: 3, filme_id: 63 },
  { _id: 361, nota: 8.7, data_avaliacao: ISODate('2025-12-30'), comentario: 'Visualmente deslumbrante.', usuario_id: 37, filme_id: 150 },
  { _id: 362, nota: 7.1, data_avaliacao: ISODate('2023-04-06'), comentario: 'Visualmente deslumbrante.', usuario_id: 26, filme_id: 203 },
  { _id: 363, nota: 7.8, data_avaliacao: ISODate('2023-04-12'), comentario: 'Entretenimento garantido.', usuario_id: 62, filme_id: 277 },
  { _id: 364, nota: 7.2, data_avaliacao: ISODate('2023-02-23'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 25, filme_id: 119 },
  { _id: 365, nota: 6.3, data_avaliacao: ISODate('2023-02-05'), comentario: 'Recomendo!', usuario_id: 29, filme_id: 147 },
  { _id: 366, nota: 6.4, data_avaliacao: ISODate('2025-07-03'), comentario: 'Superou minhas expectativas!', usuario_id: 71, filme_id: 173 },
  { _id: 367, nota: 8.3, data_avaliacao: ISODate('2024-05-13'), comentario: 'Filme que marcou gerações.', usuario_id: 32, filme_id: 96 },
  { _id: 368, nota: 6.2, data_avaliacao: ISODate('2024-05-26'), comentario: 'História envolvente.', usuario_id: 48, filme_id: 270 },
  { _id: 369, nota: 6.2, data_avaliacao: ISODate('2025-12-13'), comentario: 'Drama poderoso e emocionante.', usuario_id: 55, filme_id: 187 },
  { _id: 370, nota: 9.8, data_avaliacao: ISODate('2024-12-18'), comentario: 'Drama bem construído.', usuario_id: 73, filme_id: 116 },
  { _id: 371, nota: 7.5, data_avaliacao: ISODate('2023-07-08'), comentario: 'Atuações memoráveis.', usuario_id: 22, filme_id: 149 },
  { _id: 372, nota: 9.8, data_avaliacao: ISODate('2024-08-17'), comentario: 'Comédia divertida.', usuario_id: 28, filme_id: 170 },
  { _id: 373, nota: 7.4, data_avaliacao: ISODate('2025-06-02'), comentario: 'Filme incrível!', usuario_id: 46, filme_id: 49 },
  { _id: 374, nota: 9.4, data_avaliacao: ISODate('2023-05-12'), comentario: 'Thriller bem construído.', usuario_id: 68, filme_id: 265 },
  { _id: 375, nota: 9.0, data_avaliacao: ISODate('2023-08-02'), comentario: 'Recomendo!', usuario_id: 58, filme_id: 90 },
  { _id: 376, nota: 8.8, data_avaliacao: ISODate('2023-08-07'), comentario: 'Comédia divertida.', usuario_id: 30, filme_id: 92 },
  { _id: 377, nota: 7.2, data_avaliacao: ISODate('2025-03-14'), comentario: 'Recomendo!', usuario_id: 14, filme_id: 164 },
  { _id: 378, nota: 8.4, data_avaliacao: ISODate('2025-04-07'), comentario: 'Filme incrível!', usuario_id: 67, filme_id: 106 },
  { _id: 379, nota: 10.0, data_avaliacao: ISODate('2023-07-21'), comentario: 'Superou minhas expectativas!', usuario_id: 71, filme_id: 288 },
  { _id: 380, nota: 7.4, data_avaliacao: ISODate('2025-07-31'), comentario: 'Drama bem construído.', usuario_id: 41, filme_id: 199 },
  { _id: 381, nota: 8.7, data_avaliacao: ISODate('2025-08-01'), comentario: 'Filme que marcou gerações.', usuario_id: 63, filme_id: 15 },
  { _id: 382, nota: 8.0, data_avaliacao: ISODate('2023-09-01'), comentario: 'Entretenimento garantido.', usuario_id: 7, filme_id: 226 },
  { _id: 383, nota: 8.8, data_avaliacao: ISODate('2023-11-06'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 54, filme_id: 168 },
  { _id: 384, nota: 6.1, data_avaliacao: ISODate('2024-11-26'), comentario: 'Superou minhas expectativas!', usuario_id: 53, filme_id: 183 },
  { _id: 385, nota: 8.5, data_avaliacao: ISODate('2025-11-24'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 69, filme_id: 197 },
  { _id: 386, nota: 8.9, data_avaliacao: ISODate('2024-08-09'), comentario: 'Filme épico!', usuario_id: 10, filme_id: 32 },
  { _id: 387, nota: 7.4, data_avaliacao: ISODate('2025-03-30'), comentario: 'Visualmente deslumbrante.', usuario_id: 7, filme_id: 269 },
  { _id: 388, nota: 6.3, data_avaliacao: ISODate('2024-07-08'), comentario: 'Boa história, boa atuação.', usuario_id: 64, filme_id: 114 },
  { _id: 389, nota: 8.3, data_avaliacao: ISODate('2023-04-25'), comentario: 'Boa adaptação do livro.', usuario_id: 36, filme_id: 154 },
  { _id: 390, nota: 9.9, data_avaliacao: ISODate('2024-04-07'), comentario: 'Drama bem construído.', usuario_id: 80, filme_id: 204 },
  { _id: 391, nota: 8.1, data_avaliacao: ISODate('2025-05-19'), comentario: 'Boa adaptação do livro.', usuario_id: 53, filme_id: 177 },
  { _id: 392, nota: 7.7, data_avaliacao: ISODate('2024-10-08'), comentario: 'Filme incrível!', usuario_id: 70, filme_id: 267 },
  { _id: 393, nota: 9.5, data_avaliacao: ISODate('2025-03-20'), comentario: 'Boa adaptação do livro.', usuario_id: 54, filme_id: 167 },
  { _id: 394, nota: 6.5, data_avaliacao: ISODate('2025-04-08'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 7, filme_id: 259 },
  { _id: 395, nota: 8.7, data_avaliacao: ISODate('2025-01-02'), comentario: 'Entretenimento garantido.', usuario_id: 33, filme_id: 268 },
  { _id: 396, nota: 6.2, data_avaliacao: ISODate('2024-01-02'), comentario: 'Boa adaptação do livro.', usuario_id: 22, filme_id: 296 },
  { _id: 397, nota: 7.1, data_avaliacao: ISODate('2024-02-16'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 65, filme_id: 104 },
  { _id: 398, nota: 8.1, data_avaliacao: ISODate('2024-07-01'), comentario: 'Boa história, boa atuação.', usuario_id: 43, filme_id: 241 },
  { _id: 399, nota: 7.4, data_avaliacao: ISODate('2025-12-08'), comentario: 'Boa história, boa atuação.', usuario_id: 74, filme_id: 197 },
  { _id: 400, nota: 6.1, data_avaliacao: ISODate('2024-03-19'), comentario: 'Filme épico!', usuario_id: 17, filme_id: 38 },
  { _id: 401, nota: 6.8, data_avaliacao: ISODate('2024-05-01'), comentario: 'Muito bom!', usuario_id: 19, filme_id: 80 },
  { _id: 402, nota: 8.9, data_avaliacao: ISODate('2023-06-21'), comentario: 'Suspense envolvente.', usuario_id: 48, filme_id: 70 },
  { _id: 403, nota: 7.0, data_avaliacao: ISODate('2023-06-18'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 27, filme_id: 85 },
  { _id: 404, nota: 6.9, data_avaliacao: ISODate('2023-10-13'), comentario: 'Boa história, boa atuação.', usuario_id: 35, filme_id: 54 },
  { _id: 405, nota: 7.5, data_avaliacao: ISODate('2023-03-24'), comentario: 'Boa história, boa atuação.', usuario_id: 62, filme_id: 3 },
  { _id: 406, nota: 6.2, data_avaliacao: ISODate('2024-05-19'), comentario: 'Boa adaptação do livro.', usuario_id: 10, filme_id: 16 },
  { _id: 407, nota: 8.0, data_avaliacao: ISODate('2023-02-15'), comentario: 'Ação de primeira qualidade.', usuario_id: 61, filme_id: 184 },
  { _id: 408, nota: 8.9, data_avaliacao: ISODate('2025-04-06'), comentario: 'Suspense envolvente.', usuario_id: 20, filme_id: 81 },
  { _id: 409, nota: 7.5, data_avaliacao: ISODate('2024-05-31'), comentario: 'Comédia divertida.', usuario_id: 62, filme_id: 119 },
  { _id: 410, nota: 9.9, data_avaliacao: ISODate('2023-03-02'), comentario: 'Thriller bem construído.', usuario_id: 9, filme_id: 250 },
  { _id: 411, nota: 9.7, data_avaliacao: ISODate('2025-06-13'), comentario: 'Não gostei muito.', usuario_id: 78, filme_id: 148 },
  { _id: 412, nota: 8.4, data_avaliacao: ISODate('2025-08-30'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 59, filme_id: 87 },
  { _id: 413, nota: 6.1, data_avaliacao: ISODate('2025-05-12'), comentario: 'Filme incrível!', usuario_id: 45, filme_id: 281 },
  { _id: 414, nota: 6.9, data_avaliacao: ISODate('2023-05-29'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 56, filme_id: 284 },
  { _id: 415, nota: 8.3, data_avaliacao: ISODate('2023-01-04'), comentario: 'Atuações memoráveis.', usuario_id: 31, filme_id: 286 },
  { _id: 416, nota: 9.0, data_avaliacao: ISODate('2023-05-29'), comentario: 'Perfeição absoluta!', usuario_id: 80, filme_id: 216 },
  { _id: 417, nota: 8.5, data_avaliacao: ISODate('2025-07-19'), comentario: 'Recomendo!', usuario_id: 4, filme_id: 285 },
  { _id: 418, nota: 8.7, data_avaliacao: ISODate('2023-08-28'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 15, filme_id: 121 },
  { _id: 419, nota: 7.2, data_avaliacao: ISODate('2024-10-16'), comentario: 'Visualmente deslumbrante.', usuario_id: 40, filme_id: 237 },
  { _id: 420, nota: 8.6, data_avaliacao: ISODate('2025-10-01'), comentario: 'Boa adaptação do livro.', usuario_id: 39, filme_id: 190 },
  { _id: 421, nota: 6.1, data_avaliacao: ISODate('2024-05-19'), comentario: 'História envolvente.', usuario_id: 44, filme_id: 264 },
  { _id: 422, nota: 6.6, data_avaliacao: ISODate('2024-01-04'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 27, filme_id: 231 },
  { _id: 423, nota: 6.7, data_avaliacao: ISODate('2024-05-25'), comentario: 'Drama bem construído.', usuario_id: 35, filme_id: 41 },
  { _id: 424, nota: 6.1, data_avaliacao: ISODate('2024-11-20'), comentario: 'História envolvente.', usuario_id: 8, filme_id: 203 },
  { _id: 425, nota: 8.3, data_avaliacao: ISODate('2024-03-27'), comentario: 'Entretenimento garantido.', usuario_id: 61, filme_id: 282 },
  { _id: 426, nota: 8.3, data_avaliacao: ISODate('2025-11-17'), comentario: 'História envolvente.', usuario_id: 18, filme_id: 69 },
  { _id: 427, nota: 6.3, data_avaliacao: ISODate('2025-08-13'), comentario: 'Narrativa envolvente.', usuario_id: 63, filme_id: 139 },
  { _id: 428, nota: 7.4, data_avaliacao: ISODate('2024-10-15'), comentario: 'Narrativa envolvente.', usuario_id: 13, filme_id: 137 },
  { _id: 429, nota: 8.1, data_avaliacao: ISODate('2025-12-06'), comentario: 'Boa adaptação do livro.', usuario_id: 25, filme_id: 207 },
  { _id: 430, nota: 10.0, data_avaliacao: ISODate('2023-07-23'), comentario: 'Drama bem construído.', usuario_id: 71, filme_id: 56 },
  { _id: 431, nota: 8.5, data_avaliacao: ISODate('2023-03-15'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 31, filme_id: 104 },
  { _id: 432, nota: 9.4, data_avaliacao: ISODate('2024-05-24'), comentario: 'Atuações memoráveis.', usuario_id: 45, filme_id: 258 },
  { _id: 433, nota: 7.4, data_avaliacao: ISODate('2025-12-04'), comentario: 'Filme que me fez pensar muito.', usuario_id: 16, filme_id: 102 },
  { _id: 434, nota: 9.9, data_avaliacao: ISODate('2024-06-23'), comentario: 'Superou minhas expectativas!', usuario_id: 3, filme_id: 187 },
  { _id: 435, nota: 6.9, data_avaliacao: ISODate('2025-08-24'), comentario: 'Não gostei muito.', usuario_id: 66, filme_id: 52 },
  { _id: 436, nota: 7.2, data_avaliacao: ISODate('2024-02-27'), comentario: 'História envolvente.', usuario_id: 62, filme_id: 208 },
  { _id: 437, nota: 8.0, data_avaliacao: ISODate('2025-12-24'), comentario: 'História envolvente.', usuario_id: 10, filme_id: 254 },
  { _id: 438, nota: 8.6, data_avaliacao: ISODate('2025-10-13'), comentario: 'Não gostei muito.', usuario_id: 29, filme_id: 187 },
  { _id: 439, nota: 8.5, data_avaliacao: ISODate('2024-05-01'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 19, filme_id: 92 },
  { _id: 440, nota: 6.8, data_avaliacao: ISODate('2023-03-28'), comentario: 'Perfeição absoluta!', usuario_id: 8, filme_id: 166 },
  { _id: 441, nota: 8.1, data_avaliacao: ISODate('2023-06-17'), comentario: 'Atuações memoráveis.', usuario_id: 79, filme_id: 207 },
  { _id: 442, nota: 9.6, data_avaliacao: ISODate('2025-06-27'), comentario: 'Atuações memoráveis.', usuario_id: 45, filme_id: 47 },
  { _id: 443, nota: 6.9, data_avaliacao: ISODate('2023-12-07'), comentario: 'Visualmente deslumbrante.', usuario_id: 73, filme_id: 236 },
  { _id: 444, nota: 8.6, data_avaliacao: ISODate('2023-05-03'), comentario: 'Comédia divertida.', usuario_id: 64, filme_id: 77 },
  { _id: 445, nota: 7.5, data_avaliacao: ISODate('2023-06-14'), comentario: 'Filme que marcou gerações.', usuario_id: 11, filme_id: 47 },
  { _id: 446, nota: 9.3, data_avaliacao: ISODate('2025-10-20'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 80, filme_id: 203 },
  { _id: 447, nota: 7.7, data_avaliacao: ISODate('2025-09-30'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 11, filme_id: 171 },
  { _id: 448, nota: 8.9, data_avaliacao: ISODate('2023-10-04'), comentario: 'Atuações memoráveis.', usuario_id: 60, filme_id: 195 },
  { _id: 449, nota: 6.4, data_avaliacao: ISODate('2023-01-02'), comentario: 'Perfeição absoluta!', usuario_id: 44, filme_id: 167 },
  { _id: 450, nota: 7.0, data_avaliacao: ISODate('2025-10-05'), comentario: 'Não gostei muito.', usuario_id: 71, filme_id: 13 },
  { _id: 451, nota: 6.3, data_avaliacao: ISODate('2024-06-08'), comentario: 'Comédia divertida.', usuario_id: 58, filme_id: 85 },
  { _id: 452, nota: 8.7, data_avaliacao: ISODate('2025-07-28'), comentario: 'Visualmente deslumbrante.', usuario_id: 69, filme_id: 298 },
  { _id: 453, nota: 7.4, data_avaliacao: ISODate('2024-06-19'), comentario: 'Filme épico!', usuario_id: 63, filme_id: 59 },
  { _id: 454, nota: 8.3, data_avaliacao: ISODate('2025-06-22'), comentario: 'Filme que me fez pensar muito.', usuario_id: 62, filme_id: 119 },
  { _id: 455, nota: 9.2, data_avaliacao: ISODate('2024-03-10'), comentario: 'Drama bem construído.', usuario_id: 26, filme_id: 125 },
  { _id: 456, nota: 7.9, data_avaliacao: ISODate('2025-04-03'), comentario: 'Perfeição absoluta!', usuario_id: 23, filme_id: 146 },
  { _id: 457, nota: 6.3, data_avaliacao: ISODate('2025-10-05'), comentario: 'Boa história, boa atuação.', usuario_id: 60, filme_id: 24 },
  { _id: 458, nota: 9.2, data_avaliacao: ISODate('2023-01-27'), comentario: 'História envolvente.', usuario_id: 67, filme_id: 102 },
  { _id: 459, nota: 7.9, data_avaliacao: ISODate('2025-10-26'), comentario: 'Perfeição absoluta!', usuario_id: 31, filme_id: 88 },
  { _id: 460, nota: 9.4, data_avaliacao: ISODate('2024-10-04'), comentario: 'Filme que marcou gerações.', usuario_id: 20, filme_id: 149 },
  { _id: 461, nota: 9.4, data_avaliacao: ISODate('2023-03-30'), comentario: 'Atuações memoráveis.', usuario_id: 57, filme_id: 221 },
  { _id: 462, nota: 8.2, data_avaliacao: ISODate('2025-12-27'), comentario: 'Drama bem construído.', usuario_id: 22, filme_id: 267 },
  { _id: 463, nota: 6.6, data_avaliacao: ISODate('2024-08-28'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 73, filme_id: 150 },
  { _id: 464, nota: 6.6, data_avaliacao: ISODate('2025-06-29'), comentario: 'Drama poderoso e emocionante.', usuario_id: 25, filme_id: 27 },
  { _id: 465, nota: 7.9, data_avaliacao: ISODate('2025-04-25'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 15, filme_id: 274 },
  { _id: 466, nota: 8.8, data_avaliacao: ISODate('2024-06-15'), comentario: 'Drama bem construído.', usuario_id: 61, filme_id: 190 },
  { _id: 467, nota: 6.6, data_avaliacao: ISODate('2024-08-29'), comentario: 'Entretenimento garantido.', usuario_id: 1, filme_id: 136 },
  { _id: 468, nota: 10.0, data_avaliacao: ISODate('2023-04-11'), comentario: 'Recomendo!', usuario_id: 68, filme_id: 95 },
  { _id: 469, nota: 7.5, data_avaliacao: ISODate('2025-07-17'), comentario: 'Boa adaptação do livro.', usuario_id: 43, filme_id: 80 },
  { _id: 470, nota: 7.1, data_avaliacao: ISODate('2024-10-18'), comentario: 'História envolvente.', usuario_id: 74, filme_id: 105 },
  { _id: 471, nota: 6.7, data_avaliacao: ISODate('2024-07-01'), comentario: 'Atuações memoráveis.', usuario_id: 55, filme_id: 70 },
  { _id: 472, nota: 9.2, data_avaliacao: ISODate('2024-09-10'), comentario: 'Drama poderoso e emocionante.', usuario_id: 40, filme_id: 235 },
  { _id: 473, nota: 7.4, data_avaliacao: ISODate('2025-01-09'), comentario: 'Narrativa envolvente.', usuario_id: 19, filme_id: 89 },
  { _id: 474, nota: 7.7, data_avaliacao: ISODate('2024-06-24'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 55, filme_id: 292 },
  { _id: 475, nota: 9.9, data_avaliacao: ISODate('2025-01-03'), comentario: 'Perfeição absoluta!', usuario_id: 11, filme_id: 210 },
  { _id: 476, nota: 7.1, data_avaliacao: ISODate('2025-07-23'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 78, filme_id: 116 },
  { _id: 477, nota: 8.5, data_avaliacao: ISODate('2023-02-18'), comentario: 'Perfeição absoluta!', usuario_id: 72, filme_id: 218 },
  { _id: 478, nota: 6.0, data_avaliacao: ISODate('2024-05-16'), comentario: 'Filme épico!', usuario_id: 71, filme_id: 121 },
  { _id: 479, nota: 8.7, data_avaliacao: ISODate('2023-08-04'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 42, filme_id: 110 },
  { _id: 480, nota: 8.3, data_avaliacao: ISODate('2023-06-18'), comentario: 'Perfeição absoluta!', usuario_id: 40, filme_id: 222 },
  { _id: 481, nota: 7.6, data_avaliacao: ISODate('2024-11-05'), comentario: 'Não gostei muito.', usuario_id: 44, filme_id: 213 },
  { _id: 482, nota: 7.3, data_avaliacao: ISODate('2024-02-12'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 80, filme_id: 218 },
  { _id: 483, nota: 9.6, data_avaliacao: ISODate('2024-03-04'), comentario: 'História envolvente.', usuario_id: 53, filme_id: 73 },
  { _id: 484, nota: 6.6, data_avaliacao: ISODate('2025-04-27'), comentario: 'Excelente produção!', usuario_id: 72, filme_id: 118 },
  { _id: 485, nota: 8.6, data_avaliacao: ISODate('2025-08-07'), comentario: 'Narrativa envolvente.', usuario_id: 3, filme_id: 124 },
  { _id: 486, nota: 7.0, data_avaliacao: ISODate('2025-10-17'), comentario: 'Entretenimento garantido.', usuario_id: 52, filme_id: 172 },
  { _id: 487, nota: 9.0, data_avaliacao: ISODate('2023-02-23'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 79, filme_id: 111 },
  { _id: 488, nota: 9.0, data_avaliacao: ISODate('2025-01-01'), comentario: 'Obra-prima do cinema!', usuario_id: 42, filme_id: 295 },
  { _id: 489, nota: 6.8, data_avaliacao: ISODate('2024-02-14'), comentario: 'Filme incrível!', usuario_id: 38, filme_id: 29 },
  { _id: 490, nota: 10.0, data_avaliacao: ISODate('2024-04-10'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 60, filme_id: 194 },
  { _id: 491, nota: 9.3, data_avaliacao: ISODate('2025-06-12'), comentario: 'Filme incrível!', usuario_id: 41, filme_id: 250 },
  { _id: 492, nota: 6.3, data_avaliacao: ISODate('2023-12-07'), comentario: 'Perfeição absoluta!', usuario_id: 64, filme_id: 250 },
  { _id: 493, nota: 8.7, data_avaliacao: ISODate('2024-11-06'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 43, filme_id: 131 },
  { _id: 494, nota: 8.3, data_avaliacao: ISODate('2023-12-15'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 17, filme_id: 124 },
  { _id: 495, nota: 9.8, data_avaliacao: ISODate('2024-02-21'), comentario: 'Excelente produção!', usuario_id: 49, filme_id: 235 },
  { _id: 496, nota: 9.8, data_avaliacao: ISODate('2024-07-13'), comentario: 'Muito bom!', usuario_id: 18, filme_id: 225 },
  { _id: 497, nota: 6.2, data_avaliacao: ISODate('2023-10-22'), comentario: 'Boa adaptação do livro.', usuario_id: 79, filme_id: 23 },
  { _id: 498, nota: 9.6, data_avaliacao: ISODate('2023-12-23'), comentario: 'Filme que me fez pensar muito.', usuario_id: 25, filme_id: 60 },
  { _id: 499, nota: 6.0, data_avaliacao: ISODate('2025-06-06'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 79, filme_id: 155 },
  { _id: 500, nota: 9.4, data_avaliacao: ISODate('2023-01-22'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 63, filme_id: 110 },
  { _id: 501, nota: 9.9, data_avaliacao: ISODate('2024-03-21'), comentario: 'Visualmente deslumbrante.', usuario_id: 24, filme_id: 182 },
  { _id: 502, nota: 9.3, data_avaliacao: ISODate('2024-04-12'), comentario: 'Drama poderoso e emocionante.', usuario_id: 71, filme_id: 285 },
  { _id: 503, nota: 6.5, data_avaliacao: ISODate('2024-12-12'), comentario: 'Muito bom!', usuario_id: 30, filme_id: 7 },
  { _id: 504, nota: 6.9, data_avaliacao: ISODate('2023-10-04'), comentario: 'Boa adaptação do livro.', usuario_id: 75, filme_id: 31 },
  { _id: 505, nota: 9.0, data_avaliacao: ISODate('2023-07-05'), comentario: 'Visualmente deslumbrante.', usuario_id: 4, filme_id: 219 },
  { _id: 506, nota: 8.9, data_avaliacao: ISODate('2024-06-17'), comentario: 'Superou minhas expectativas!', usuario_id: 64, filme_id: 148 },
  { _id: 507, nota: 9.0, data_avaliacao: ISODate('2025-03-18'), comentario: 'Boa história, boa atuação.', usuario_id: 66, filme_id: 85 },
  { _id: 508, nota: 7.0, data_avaliacao: ISODate('2024-12-27'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 16, filme_id: 146 },
  { _id: 509, nota: 8.1, data_avaliacao: ISODate('2025-02-18'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 50, filme_id: 91 },
  { _id: 510, nota: 7.6, data_avaliacao: ISODate('2024-10-13'), comentario: 'Muito bom!', usuario_id: 4, filme_id: 251 },
  { _id: 511, nota: 8.8, data_avaliacao: ISODate('2024-01-11'), comentario: 'Recomendo!', usuario_id: 39, filme_id: 287 },
  { _id: 512, nota: 9.5, data_avaliacao: ISODate('2024-08-16'), comentario: 'Muito bom!', usuario_id: 58, filme_id: 9 },
  { _id: 513, nota: 8.4, data_avaliacao: ISODate('2025-01-17'), comentario: 'Boa história, boa atuação.', usuario_id: 62, filme_id: 168 },
  { _id: 514, nota: 7.0, data_avaliacao: ISODate('2024-09-06'), comentario: 'Filme épico!', usuario_id: 57, filme_id: 166 },
  { _id: 515, nota: 8.7, data_avaliacao: ISODate('2025-04-14'), comentario: 'Superou minhas expectativas!', usuario_id: 51, filme_id: 229 },
  { _id: 516, nota: 9.2, data_avaliacao: ISODate('2025-05-25'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 75, filme_id: 53 },
  { _id: 517, nota: 6.9, data_avaliacao: ISODate('2023-08-03'), comentario: 'Narrativa envolvente.', usuario_id: 19, filme_id: 229 },
  { _id: 518, nota: 6.6, data_avaliacao: ISODate('2025-02-25'), comentario: 'História envolvente.', usuario_id: 70, filme_id: 145 },
  { _id: 519, nota: 9.6, data_avaliacao: ISODate('2023-05-08'), comentario: 'Narrativa envolvente.', usuario_id: 72, filme_id: 127 },
  { _id: 520, nota: 7.1, data_avaliacao: ISODate('2023-10-11'), comentario: 'Filme que marcou gerações.', usuario_id: 58, filme_id: 119 },
  { _id: 521, nota: 6.1, data_avaliacao: ISODate('2023-06-17'), comentario: 'Atuações memoráveis.', usuario_id: 60, filme_id: 35 },
  { _id: 522, nota: 7.0, data_avaliacao: ISODate('2024-07-15'), comentario: 'Ação de primeira qualidade.', usuario_id: 65, filme_id: 41 },
  { _id: 523, nota: 7.0, data_avaliacao: ISODate('2025-06-23'), comentario: 'Drama bem construído.', usuario_id: 62, filme_id: 212 },
  { _id: 524, nota: 6.5, data_avaliacao: ISODate('2023-12-03'), comentario: 'Recomendo!', usuario_id: 71, filme_id: 218 },
  { _id: 525, nota: 6.9, data_avaliacao: ISODate('2023-08-23'), comentario: 'Comédia divertida.', usuario_id: 56, filme_id: 153 },
  { _id: 526, nota: 6.7, data_avaliacao: ISODate('2023-12-28'), comentario: 'Comédia divertida.', usuario_id: 2, filme_id: 146 },
  { _id: 527, nota: 6.4, data_avaliacao: ISODate('2024-10-16'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 69, filme_id: 75 },
  { _id: 528, nota: 8.8, data_avaliacao: ISODate('2024-04-27'), comentario: 'Não gostei muito.', usuario_id: 18, filme_id: 289 },
  { _id: 529, nota: 7.4, data_avaliacao: ISODate('2023-05-06'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 11, filme_id: 44 },
  { _id: 530, nota: 9.8, data_avaliacao: ISODate('2025-08-17'), comentario: 'Suspense envolvente.', usuario_id: 53, filme_id: 103 },
  { _id: 531, nota: 6.2, data_avaliacao: ISODate('2025-04-05'), comentario: 'Thriller bem construído.', usuario_id: 8, filme_id: 198 },
  { _id: 532, nota: 7.3, data_avaliacao: ISODate('2025-02-01'), comentario: 'Muito bom!', usuario_id: 65, filme_id: 266 },
  { _id: 533, nota: 6.4, data_avaliacao: ISODate('2023-08-25'), comentario: 'Boa adaptação do livro.', usuario_id: 49, filme_id: 123 },
  { _id: 534, nota: 6.3, data_avaliacao: ISODate('2023-08-26'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 30, filme_id: 264 },
  { _id: 535, nota: 9.2, data_avaliacao: ISODate('2024-04-06'), comentario: 'Atuações memoráveis.', usuario_id: 49, filme_id: 125 },
  { _id: 536, nota: 6.5, data_avaliacao: ISODate('2023-02-03'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 73, filme_id: 94 },
  { _id: 537, nota: 6.5, data_avaliacao: ISODate('2023-12-08'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 55, filme_id: 173 },
  { _id: 538, nota: 6.1, data_avaliacao: ISODate('2024-09-06'), comentario: 'Filme incrível!', usuario_id: 67, filme_id: 83 },
  { _id: 539, nota: 6.0, data_avaliacao: ISODate('2024-11-14'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 45, filme_id: 283 },
  { _id: 540, nota: 6.2, data_avaliacao: ISODate('2023-11-14'), comentario: 'Excelente produção!', usuario_id: 45, filme_id: 164 },
  { _id: 541, nota: 6.4, data_avaliacao: ISODate('2025-06-21'), comentario: 'Boa história, boa atuação.', usuario_id: 16, filme_id: 205 },
  { _id: 542, nota: 9.7, data_avaliacao: ISODate('2023-04-03'), comentario: 'Narrativa envolvente.', usuario_id: 79, filme_id: 281 },
  { _id: 543, nota: 8.1, data_avaliacao: ISODate('2023-09-30'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 60, filme_id: 271 },
  { _id: 544, nota: 8.3, data_avaliacao: ISODate('2023-11-25'), comentario: 'Filme que marcou gerações.', usuario_id: 1, filme_id: 264 },
  { _id: 545, nota: 7.6, data_avaliacao: ISODate('2024-07-14'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 8, filme_id: 96 },
  { _id: 546, nota: 7.0, data_avaliacao: ISODate('2024-05-02'), comentario: 'Suspense envolvente.', usuario_id: 45, filme_id: 300 },
  { _id: 547, nota: 6.0, data_avaliacao: ISODate('2025-05-14'), comentario: 'História envolvente.', usuario_id: 52, filme_id: 49 },
  { _id: 548, nota: 9.1, data_avaliacao: ISODate('2023-08-13'), comentario: 'Ação de primeira qualidade.', usuario_id: 33, filme_id: 107 },
  { _id: 549, nota: 6.1, data_avaliacao: ISODate('2023-07-25'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 69, filme_id: 266 },
  { _id: 550, nota: 9.1, data_avaliacao: ISODate('2024-07-07'), comentario: 'Filme que me fez pensar muito.', usuario_id: 21, filme_id: 159 },
  { _id: 551, nota: 7.0, data_avaliacao: ISODate('2024-02-20'), comentario: 'Não gostei muito.', usuario_id: 22, filme_id: 57 },
  { _id: 552, nota: 6.5, data_avaliacao: ISODate('2024-07-02'), comentario: 'Filme épico!', usuario_id: 57, filme_id: 15 },
  { _id: 553, nota: 9.9, data_avaliacao: ISODate('2025-08-14'), comentario: 'Perfeição absoluta!', usuario_id: 27, filme_id: 22 },
  { _id: 554, nota: 7.0, data_avaliacao: ISODate('2023-08-15'), comentario: 'Atuações memoráveis.', usuario_id: 2, filme_id: 6 },
  { _id: 555, nota: 6.0, data_avaliacao: ISODate('2024-09-08'), comentario: 'Obra-prima do cinema!', usuario_id: 53, filme_id: 3 },
  { _id: 556, nota: 6.1, data_avaliacao: ISODate('2024-02-14'), comentario: 'Não gostei muito.', usuario_id: 3, filme_id: 242 },
  { _id: 557, nota: 7.2, data_avaliacao: ISODate('2024-11-09'), comentario: 'Obra-prima do cinema!', usuario_id: 37, filme_id: 4 },
  { _id: 558, nota: 7.4, data_avaliacao: ISODate('2025-01-03'), comentario: 'Muito bom!', usuario_id: 71, filme_id: 214 },
  { _id: 559, nota: 7.5, data_avaliacao: ISODate('2024-07-27'), comentario: 'Muito bom!', usuario_id: 53, filme_id: 39 },
  { _id: 560, nota: 7.0, data_avaliacao: ISODate('2025-10-02'), comentario: 'Muito bom!', usuario_id: 76, filme_id: 78 },
  { _id: 561, nota: 7.7, data_avaliacao: ISODate('2023-08-13'), comentario: 'Ação de primeira qualidade.', usuario_id: 2, filme_id: 236 },
  { _id: 562, nota: 6.0, data_avaliacao: ISODate('2024-02-10'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 62, filme_id: 176 },
  { _id: 563, nota: 8.9, data_avaliacao: ISODate('2023-12-14'), comentario: 'Visualmente deslumbrante.', usuario_id: 29, filme_id: 45 },
  { _id: 564, nota: 8.7, data_avaliacao: ISODate('2023-12-14'), comentario: 'Obra-prima do cinema!', usuario_id: 25, filme_id: 194 },
  { _id: 565, nota: 7.7, data_avaliacao: ISODate('2023-06-29'), comentario: 'Filme que me fez pensar muito.', usuario_id: 55, filme_id: 87 },
  { _id: 566, nota: 9.9, data_avaliacao: ISODate('2024-04-10'), comentario: 'Drama poderoso e emocionante.', usuario_id: 17, filme_id: 39 },
  { _id: 567, nota: 6.6, data_avaliacao: ISODate('2023-12-25'), comentario: 'Entretenimento garantido.', usuario_id: 15, filme_id: 25 },
  { _id: 568, nota: 9.2, data_avaliacao: ISODate('2025-08-08'), comentario: 'Suspense envolvente.', usuario_id: 18, filme_id: 163 },
  { _id: 569, nota: 9.3, data_avaliacao: ISODate('2025-10-11'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 6, filme_id: 206 },
  { _id: 570, nota: 7.5, data_avaliacao: ISODate('2025-09-09'), comentario: 'Comédia divertida.', usuario_id: 37, filme_id: 63 },
  { _id: 571, nota: 9.0, data_avaliacao: ISODate('2025-01-02'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 64, filme_id: 201 },
  { _id: 572, nota: 7.7, data_avaliacao: ISODate('2025-10-06'), comentario: 'Perfeição absoluta!', usuario_id: 50, filme_id: 208 },
  { _id: 573, nota: 7.7, data_avaliacao: ISODate('2024-06-20'), comentario: 'Superou minhas expectativas!', usuario_id: 31, filme_id: 30 },
  { _id: 574, nota: 6.4, data_avaliacao: ISODate('2025-01-29'), comentario: 'Drama bem construído.', usuario_id: 1, filme_id: 135 },
  { _id: 575, nota: 9.4, data_avaliacao: ISODate('2024-12-12'), comentario: 'Perfeição absoluta!', usuario_id: 4, filme_id: 72 },
  { _id: 576, nota: 8.1, data_avaliacao: ISODate('2025-01-29'), comentario: 'Filme épico!', usuario_id: 29, filme_id: 212 },
  { _id: 577, nota: 8.6, data_avaliacao: ISODate('2023-02-20'), comentario: 'Muito bom!', usuario_id: 70, filme_id: 180 },
  { _id: 578, nota: 7.2, data_avaliacao: ISODate('2025-12-12'), comentario: 'Thriller bem construído.', usuario_id: 5, filme_id: 15 },
  { _id: 579, nota: 6.8, data_avaliacao: ISODate('2025-12-30'), comentario: 'Ação de primeira qualidade.', usuario_id: 57, filme_id: 126 },
  { _id: 580, nota: 6.1, data_avaliacao: ISODate('2025-10-21'), comentario: 'Superou minhas expectativas!', usuario_id: 80, filme_id: 96 },
  { _id: 581, nota: 9.3, data_avaliacao: ISODate('2024-01-29'), comentario: 'Ação de primeira qualidade.', usuario_id: 20, filme_id: 289 },
  { _id: 582, nota: 10.0, data_avaliacao: ISODate('2024-09-13'), comentario: 'Filme incrível!', usuario_id: 29, filme_id: 90 },
  { _id: 583, nota: 6.2, data_avaliacao: ISODate('2024-09-14'), comentario: 'Boa história, boa atuação.', usuario_id: 70, filme_id: 185 },
  { _id: 584, nota: 8.5, data_avaliacao: ISODate('2024-08-26'), comentario: 'Comédia divertida.', usuario_id: 78, filme_id: 271 },
  { _id: 585, nota: 9.9, data_avaliacao: ISODate('2023-09-28'), comentario: 'Filme que marcou gerações.', usuario_id: 65, filme_id: 55 },
  { _id: 586, nota: 9.3, data_avaliacao: ISODate('2023-03-14'), comentario: 'Thriller bem construído.', usuario_id: 6, filme_id: 100 },
  { _id: 587, nota: 9.9, data_avaliacao: ISODate('2023-05-11'), comentario: 'Thriller bem construído.', usuario_id: 79, filme_id: 87 },
  { _id: 588, nota: 6.8, data_avaliacao: ISODate('2025-11-30'), comentario: 'Excelente produção!', usuario_id: 13, filme_id: 7 },
  { _id: 589, nota: 8.6, data_avaliacao: ISODate('2023-10-18'), comentario: 'Comédia divertida.', usuario_id: 15, filme_id: 79 },
  { _id: 590, nota: 6.5, data_avaliacao: ISODate('2023-04-20'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 40, filme_id: 272 },
  { _id: 591, nota: 7.1, data_avaliacao: ISODate('2023-09-13'), comentario: 'História envolvente.', usuario_id: 74, filme_id: 241 },
  { _id: 592, nota: 8.4, data_avaliacao: ISODate('2024-07-08'), comentario: 'Superou minhas expectativas!', usuario_id: 64, filme_id: 177 },
  { _id: 593, nota: 8.0, data_avaliacao: ISODate('2023-03-06'), comentario: 'Ação de primeira qualidade.', usuario_id: 70, filme_id: 134 },
  { _id: 594, nota: 6.8, data_avaliacao: ISODate('2025-03-11'), comentario: 'Ação de primeira qualidade.', usuario_id: 59, filme_id: 17 },
  { _id: 595, nota: 9.7, data_avaliacao: ISODate('2025-05-29'), comentario: 'Boa história, boa atuação.', usuario_id: 23, filme_id: 167 },
  { _id: 596, nota: 8.7, data_avaliacao: ISODate('2024-09-08'), comentario: 'Boa história, boa atuação.', usuario_id: 10, filme_id: 134 },
  { _id: 597, nota: 9.6, data_avaliacao: ISODate('2024-08-15'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 68, filme_id: 84 },
  { _id: 598, nota: 8.7, data_avaliacao: ISODate('2025-04-04'), comentario: 'Superou minhas expectativas!', usuario_id: 41, filme_id: 112 },
  { _id: 599, nota: 8.3, data_avaliacao: ISODate('2024-03-29'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 65, filme_id: 141 },
  { _id: 600, nota: 7.3, data_avaliacao: ISODate('2024-12-22'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 46, filme_id: 169 },
  { _id: 601, nota: 9.8, data_avaliacao: ISODate('2024-11-25'), comentario: 'Filme que me fez pensar muito.', usuario_id: 27, filme_id: 178 },
  { _id: 602, nota: 8.2, data_avaliacao: ISODate('2025-05-12'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 53, filme_id: 209 },
  { _id: 603, nota: 9.8, data_avaliacao: ISODate('2023-04-30'), comentario: 'Ação de primeira qualidade.', usuario_id: 59, filme_id: 188 },
  { _id: 604, nota: 8.6, data_avaliacao: ISODate('2024-01-16'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 45, filme_id: 261 },
  { _id: 605, nota: 7.3, data_avaliacao: ISODate('2023-09-08'), comentario: 'Não gostei muito.', usuario_id: 18, filme_id: 38 },
  { _id: 606, nota: 9.8, data_avaliacao: ISODate('2025-07-09'), comentario: 'Ação de primeira qualidade.', usuario_id: 66, filme_id: 72 },
  { _id: 607, nota: 9.4, data_avaliacao: ISODate('2024-12-03'), comentario: 'Superou minhas expectativas!', usuario_id: 47, filme_id: 31 },
  { _id: 608, nota: 9.2, data_avaliacao: ISODate('2023-12-14'), comentario: 'Boa história, boa atuação.', usuario_id: 66, filme_id: 185 },
  { _id: 609, nota: 8.4, data_avaliacao: ISODate('2025-01-17'), comentario: 'Filme que me fez pensar muito.', usuario_id: 53, filme_id: 60 },
  { _id: 610, nota: 9.2, data_avaliacao: ISODate('2024-07-14'), comentario: 'Visualmente deslumbrante.', usuario_id: 42, filme_id: 73 },
  { _id: 611, nota: 9.5, data_avaliacao: ISODate('2023-05-19'), comentario: 'Filme incrível!', usuario_id: 68, filme_id: 115 },
  { _id: 612, nota: 9.2, data_avaliacao: ISODate('2025-05-05'), comentario: 'Filme que marcou gerações.', usuario_id: 4, filme_id: 154 },
  { _id: 613, nota: 6.3, data_avaliacao: ISODate('2024-08-10'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 62, filme_id: 155 },
  { _id: 614, nota: 8.6, data_avaliacao: ISODate('2025-05-31'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 22, filme_id: 269 },
  { _id: 615, nota: 9.3, data_avaliacao: ISODate('2023-05-15'), comentario: 'Entretenimento garantido.', usuario_id: 62, filme_id: 54 },
  { _id: 616, nota: 9.2, data_avaliacao: ISODate('2025-04-09'), comentario: 'Narrativa envolvente.', usuario_id: 31, filme_id: 186 },
  { _id: 617, nota: 9.3, data_avaliacao: ISODate('2023-08-01'), comentario: 'Drama poderoso e emocionante.', usuario_id: 67, filme_id: 276 },
  { _id: 618, nota: 9.5, data_avaliacao: ISODate('2025-08-03'), comentario: 'Atuações memoráveis.', usuario_id: 79, filme_id: 232 },
  { _id: 619, nota: 9.1, data_avaliacao: ISODate('2025-05-21'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 48, filme_id: 289 },
  { _id: 620, nota: 7.5, data_avaliacao: ISODate('2025-06-02'), comentario: 'Boa adaptação do livro.', usuario_id: 37, filme_id: 260 },
  { _id: 621, nota: 9.8, data_avaliacao: ISODate('2025-09-10'), comentario: 'Superou minhas expectativas!', usuario_id: 26, filme_id: 35 },
  { _id: 622, nota: 7.7, data_avaliacao: ISODate('2025-01-05'), comentario: 'Thriller bem construído.', usuario_id: 57, filme_id: 20 },
  { _id: 623, nota: 9.3, data_avaliacao: ISODate('2025-11-11'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 20, filme_id: 135 },
  { _id: 624, nota: 9.2, data_avaliacao: ISODate('2024-11-07'), comentario: 'Boa história, boa atuação.', usuario_id: 67, filme_id: 268 },
  { _id: 625, nota: 8.8, data_avaliacao: ISODate('2023-12-19'), comentario: 'Drama poderoso e emocionante.', usuario_id: 11, filme_id: 96 },
  { _id: 626, nota: 6.9, data_avaliacao: ISODate('2024-04-29'), comentario: 'Boa história, boa atuação.', usuario_id: 6, filme_id: 203 },
  { _id: 627, nota: 8.4, data_avaliacao: ISODate('2024-07-10'), comentario: 'Ação de primeira qualidade.', usuario_id: 59, filme_id: 239 },
  { _id: 628, nota: 9.6, data_avaliacao: ISODate('2024-03-31'), comentario: 'Filme que marcou gerações.', usuario_id: 24, filme_id: 94 },
  { _id: 629, nota: 7.6, data_avaliacao: ISODate('2023-03-24'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 61, filme_id: 89 },
  { _id: 630, nota: 8.5, data_avaliacao: ISODate('2025-11-25'), comentario: 'Visualmente deslumbrante.', usuario_id: 74, filme_id: 87 },
  { _id: 631, nota: 9.8, data_avaliacao: ISODate('2024-06-03'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 11, filme_id: 206 },
  { _id: 632, nota: 8.8, data_avaliacao: ISODate('2025-03-03'), comentario: 'Ação de primeira qualidade.', usuario_id: 44, filme_id: 95 },
  { _id: 633, nota: 6.0, data_avaliacao: ISODate('2024-06-19'), comentario: 'Thriller bem construído.', usuario_id: 50, filme_id: 99 },
  { _id: 634, nota: 6.9, data_avaliacao: ISODate('2023-06-09'), comentario: 'Filme que marcou gerações.', usuario_id: 27, filme_id: 3 },
  { _id: 635, nota: 8.3, data_avaliacao: ISODate('2025-02-18'), comentario: 'Thriller bem construído.', usuario_id: 49, filme_id: 100 },
  { _id: 636, nota: 9.7, data_avaliacao: ISODate('2023-07-09'), comentario: 'Filme épico!', usuario_id: 4, filme_id: 258 },
  { _id: 637, nota: 7.0, data_avaliacao: ISODate('2025-10-14'), comentario: 'Comédia divertida.', usuario_id: 50, filme_id: 208 },
  { _id: 638, nota: 8.6, data_avaliacao: ISODate('2025-02-07'), comentario: 'Obra-prima do cinema!', usuario_id: 33, filme_id: 292 },
  { _id: 639, nota: 8.5, data_avaliacao: ISODate('2024-09-23'), comentario: 'Superou minhas expectativas!', usuario_id: 49, filme_id: 34 },
  { _id: 640, nota: 9.6, data_avaliacao: ISODate('2024-12-22'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 7, filme_id: 201 },
  { _id: 641, nota: 7.3, data_avaliacao: ISODate('2024-02-18'), comentario: 'Visualmente deslumbrante.', usuario_id: 50, filme_id: 112 },
  { _id: 642, nota: 7.6, data_avaliacao: ISODate('2024-12-05'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 30, filme_id: 170 },
  { _id: 643, nota: 10.0, data_avaliacao: ISODate('2024-10-26'), comentario: 'Drama poderoso e emocionante.', usuario_id: 36, filme_id: 156 },
  { _id: 644, nota: 7.1, data_avaliacao: ISODate('2025-02-10'), comentario: 'Thriller bem construído.', usuario_id: 25, filme_id: 94 },
  { _id: 645, nota: 8.3, data_avaliacao: ISODate('2023-01-26'), comentario: 'Comédia divertida.', usuario_id: 68, filme_id: 102 },
  { _id: 646, nota: 8.4, data_avaliacao: ISODate('2024-08-25'), comentario: 'Perfeição absoluta!', usuario_id: 33, filme_id: 20 },
  { _id: 647, nota: 8.3, data_avaliacao: ISODate('2023-10-01'), comentario: 'Drama poderoso e emocionante.', usuario_id: 35, filme_id: 263 },
  { _id: 648, nota: 7.9, data_avaliacao: ISODate('2025-01-21'), comentario: 'Superou minhas expectativas!', usuario_id: 18, filme_id: 128 },
  { _id: 649, nota: 9.8, data_avaliacao: ISODate('2023-07-23'), comentario: 'Comédia divertida.', usuario_id: 72, filme_id: 11 },
  { _id: 650, nota: 8.5, data_avaliacao: ISODate('2024-08-08'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 49, filme_id: 298 },
  { _id: 651, nota: 9.4, data_avaliacao: ISODate('2024-03-22'), comentario: 'Filme que marcou gerações.', usuario_id: 18, filme_id: 152 },
  { _id: 652, nota: 9.9, data_avaliacao: ISODate('2023-05-14'), comentario: 'Ação de primeira qualidade.', usuario_id: 6, filme_id: 211 },
  { _id: 653, nota: 7.0, data_avaliacao: ISODate('2025-01-07'), comentario: 'Ação de primeira qualidade.', usuario_id: 70, filme_id: 246 },
  { _id: 654, nota: 7.5, data_avaliacao: ISODate('2023-08-16'), comentario: 'Ação de primeira qualidade.', usuario_id: 28, filme_id: 107 },
  { _id: 655, nota: 6.5, data_avaliacao: ISODate('2023-06-14'), comentario: 'Narrativa envolvente.', usuario_id: 61, filme_id: 101 },
  { _id: 656, nota: 7.5, data_avaliacao: ISODate('2025-04-20'), comentario: 'Boa adaptação do livro.', usuario_id: 13, filme_id: 255 },
  { _id: 657, nota: 7.1, data_avaliacao: ISODate('2024-09-09'), comentario: 'Drama bem construído.', usuario_id: 39, filme_id: 220 },
  { _id: 658, nota: 8.6, data_avaliacao: ISODate('2024-01-17'), comentario: 'Recomendo!', usuario_id: 38, filme_id: 116 },
  { _id: 659, nota: 7.9, data_avaliacao: ISODate('2024-02-18'), comentario: 'Drama poderoso e emocionante.', usuario_id: 34, filme_id: 91 },
  { _id: 660, nota: 7.2, data_avaliacao: ISODate('2023-07-29'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 54, filme_id: 160 },
  { _id: 661, nota: 9.8, data_avaliacao: ISODate('2025-07-05'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 68, filme_id: 299 },
  { _id: 662, nota: 8.2, data_avaliacao: ISODate('2024-04-21'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 72, filme_id: 143 },
  { _id: 663, nota: 9.6, data_avaliacao: ISODate('2024-02-05'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 46, filme_id: 87 },
  { _id: 664, nota: 8.1, data_avaliacao: ISODate('2024-09-08'), comentario: 'Suspense envolvente.', usuario_id: 39, filme_id: 223 },
  { _id: 665, nota: 8.8, data_avaliacao: ISODate('2023-07-12'), comentario: 'Muito bom!', usuario_id: 36, filme_id: 261 },
  { _id: 666, nota: 8.5, data_avaliacao: ISODate('2025-04-07'), comentario: 'Boa adaptação do livro.', usuario_id: 46, filme_id: 293 },
  { _id: 667, nota: 7.0, data_avaliacao: ISODate('2024-01-19'), comentario: 'Suspense envolvente.', usuario_id: 1, filme_id: 193 },
  { _id: 668, nota: 6.3, data_avaliacao: ISODate('2025-05-20'), comentario: 'História envolvente.', usuario_id: 59, filme_id: 28 },
  { _id: 669, nota: 6.7, data_avaliacao: ISODate('2024-12-01'), comentario: 'Visualmente deslumbrante.', usuario_id: 26, filme_id: 179 },
  { _id: 670, nota: 8.2, data_avaliacao: ISODate('2024-10-27'), comentario: 'Filme que marcou gerações.', usuario_id: 36, filme_id: 230 },
  { _id: 671, nota: 6.6, data_avaliacao: ISODate('2023-07-01'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 26, filme_id: 43 },
  { _id: 672, nota: 9.9, data_avaliacao: ISODate('2023-06-02'), comentario: 'Boa história, boa atuação.', usuario_id: 8, filme_id: 228 },
  { _id: 673, nota: 6.1, data_avaliacao: ISODate('2025-07-12'), comentario: 'Excelente produção!', usuario_id: 3, filme_id: 175 },
  { _id: 674, nota: 8.2, data_avaliacao: ISODate('2025-01-16'), comentario: 'Ação de primeira qualidade.', usuario_id: 44, filme_id: 108 },
  { _id: 675, nota: 6.4, data_avaliacao: ISODate('2024-12-30'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 60, filme_id: 217 },
  { _id: 676, nota: 9.7, data_avaliacao: ISODate('2024-05-06'), comentario: 'Boa adaptação do livro.', usuario_id: 74, filme_id: 165 },
  { _id: 677, nota: 8.3, data_avaliacao: ISODate('2024-09-14'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 76, filme_id: 206 },
  { _id: 678, nota: 9.5, data_avaliacao: ISODate('2025-01-04'), comentario: 'Comédia divertida.', usuario_id: 37, filme_id: 193 },
  { _id: 679, nota: 7.0, data_avaliacao: ISODate('2025-04-14'), comentario: 'Boa história, boa atuação.', usuario_id: 13, filme_id: 101 },
  { _id: 680, nota: 7.5, data_avaliacao: ISODate('2025-04-21'), comentario: 'História envolvente.', usuario_id: 47, filme_id: 289 },
  { _id: 681, nota: 7.1, data_avaliacao: ISODate('2023-09-09'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 62, filme_id: 114 },
  { _id: 682, nota: 8.6, data_avaliacao: ISODate('2023-03-30'), comentario: 'Filme que me fez pensar muito.', usuario_id: 19, filme_id: 22 },
  { _id: 683, nota: 6.3, data_avaliacao: ISODate('2025-12-27'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 69, filme_id: 226 },
  { _id: 684, nota: 6.5, data_avaliacao: ISODate('2024-11-06'), comentario: 'Narrativa envolvente.', usuario_id: 46, filme_id: 101 },
  { _id: 685, nota: 9.8, data_avaliacao: ISODate('2025-04-10'), comentario: 'Superou minhas expectativas!', usuario_id: 14, filme_id: 214 },
  { _id: 686, nota: 9.5, data_avaliacao: ISODate('2023-01-18'), comentario: 'Drama bem construído.', usuario_id: 56, filme_id: 24 },
  { _id: 687, nota: 7.2, data_avaliacao: ISODate('2024-10-31'), comentario: 'Drama poderoso e emocionante.', usuario_id: 38, filme_id: 115 },
  { _id: 688, nota: 6.8, data_avaliacao: ISODate('2024-06-30'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 60, filme_id: 230 },
  { _id: 689, nota: 8.2, data_avaliacao: ISODate('2023-04-06'), comentario: 'Filme que me fez pensar muito.', usuario_id: 73, filme_id: 222 },
  { _id: 690, nota: 8.9, data_avaliacao: ISODate('2023-11-19'), comentario: 'História envolvente.', usuario_id: 16, filme_id: 242 },
  { _id: 691, nota: 6.2, data_avaliacao: ISODate('2023-07-27'), comentario: 'Filme épico!', usuario_id: 27, filme_id: 108 },
  { _id: 692, nota: 9.0, data_avaliacao: ISODate('2023-02-12'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 22, filme_id: 145 },
  { _id: 693, nota: 7.5, data_avaliacao: ISODate('2024-01-13'), comentario: 'História envolvente.', usuario_id: 40, filme_id: 62 },
  { _id: 694, nota: 6.8, data_avaliacao: ISODate('2024-03-04'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 68, filme_id: 205 },
  { _id: 695, nota: 6.1, data_avaliacao: ISODate('2024-07-30'), comentario: 'Recomendo!', usuario_id: 4, filme_id: 189 },
  { _id: 696, nota: 8.2, data_avaliacao: ISODate('2023-04-10'), comentario: 'Filme épico!', usuario_id: 41, filme_id: 104 },
  { _id: 697, nota: 6.4, data_avaliacao: ISODate('2023-01-31'), comentario: 'Narrativa envolvente.', usuario_id: 29, filme_id: 234 },
  { _id: 698, nota: 7.1, data_avaliacao: ISODate('2025-08-16'), comentario: 'Excelente produção!', usuario_id: 44, filme_id: 262 },
  { _id: 699, nota: 6.6, data_avaliacao: ISODate('2024-04-04'), comentario: 'Visualmente deslumbrante.', usuario_id: 10, filme_id: 212 },
  { _id: 700, nota: 6.1, data_avaliacao: ISODate('2024-02-02'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 17, filme_id: 276 },
  { _id: 701, nota: 6.3, data_avaliacao: ISODate('2023-02-02'), comentario: 'Excelente produção!', usuario_id: 56, filme_id: 209 },
  { _id: 702, nota: 8.4, data_avaliacao: ISODate('2024-09-09'), comentario: 'Boa história, boa atuação.', usuario_id: 22, filme_id: 244 },
  { _id: 703, nota: 6.5, data_avaliacao: ISODate('2023-07-17'), comentario: 'Filme que me fez pensar muito.', usuario_id: 62, filme_id: 150 },
  { _id: 704, nota: 7.9, data_avaliacao: ISODate('2024-10-24'), comentario: 'Visualmente deslumbrante.', usuario_id: 43, filme_id: 25 },
  { _id: 705, nota: 8.7, data_avaliacao: ISODate('2024-07-15'), comentario: 'Filme incrível!', usuario_id: 25, filme_id: 19 },
  { _id: 706, nota: 7.0, data_avaliacao: ISODate('2024-01-12'), comentario: 'Perfeição absoluta!', usuario_id: 15, filme_id: 193 },
  { _id: 707, nota: 8.2, data_avaliacao: ISODate('2025-06-18'), comentario: 'Muito bom!', usuario_id: 53, filme_id: 272 },
  { _id: 708, nota: 6.9, data_avaliacao: ISODate('2024-08-17'), comentario: 'Boa história, boa atuação.', usuario_id: 25, filme_id: 153 },
  { _id: 709, nota: 8.0, data_avaliacao: ISODate('2025-04-18'), comentario: 'Narrativa envolvente.', usuario_id: 17, filme_id: 49 },
  { _id: 710, nota: 6.2, data_avaliacao: ISODate('2025-05-25'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 33, filme_id: 80 },
  { _id: 711, nota: 9.4, data_avaliacao: ISODate('2024-07-13'), comentario: 'Comédia divertida.', usuario_id: 30, filme_id: 61 },
  { _id: 712, nota: 8.9, data_avaliacao: ISODate('2024-07-31'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 50, filme_id: 296 },
  { _id: 713, nota: 9.5, data_avaliacao: ISODate('2024-08-16'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 75, filme_id: 210 },
  { _id: 714, nota: 7.9, data_avaliacao: ISODate('2023-11-10'), comentario: 'Comédia divertida.', usuario_id: 77, filme_id: 11 },
  { _id: 715, nota: 7.8, data_avaliacao: ISODate('2023-10-18'), comentario: 'Drama bem construído.', usuario_id: 17, filme_id: 192 },
  { _id: 716, nota: 9.6, data_avaliacao: ISODate('2023-09-25'), comentario: 'Visualmente deslumbrante.', usuario_id: 67, filme_id: 194 },
  { _id: 717, nota: 8.9, data_avaliacao: ISODate('2024-05-14'), comentario: 'Comédia divertida.', usuario_id: 5, filme_id: 290 },
  { _id: 718, nota: 7.1, data_avaliacao: ISODate('2023-06-01'), comentario: 'Suspense envolvente.', usuario_id: 57, filme_id: 37 },
  { _id: 719, nota: 7.2, data_avaliacao: ISODate('2025-08-19'), comentario: 'Filme incrível!', usuario_id: 60, filme_id: 179 },
  { _id: 720, nota: 8.7, data_avaliacao: ISODate('2023-12-07'), comentario: 'Atuações memoráveis.', usuario_id: 71, filme_id: 86 },
  { _id: 721, nota: 9.8, data_avaliacao: ISODate('2023-04-03'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 37, filme_id: 113 },
  { _id: 722, nota: 6.9, data_avaliacao: ISODate('2024-01-29'), comentario: 'Entretenimento garantido.', usuario_id: 56, filme_id: 64 },
  { _id: 723, nota: 8.5, data_avaliacao: ISODate('2025-06-17'), comentario: 'Atuações memoráveis.', usuario_id: 55, filme_id: 183 },
  { _id: 724, nota: 8.8, data_avaliacao: ISODate('2023-11-07'), comentario: 'Perfeição absoluta!', usuario_id: 46, filme_id: 11 },
  { _id: 725, nota: 7.7, data_avaliacao: ISODate('2024-06-13'), comentario: 'Muito bom!', usuario_id: 26, filme_id: 4 },
  { _id: 726, nota: 7.6, data_avaliacao: ISODate('2023-01-30'), comentario: 'Excelente produção!', usuario_id: 54, filme_id: 188 },
  { _id: 727, nota: 9.8, data_avaliacao: ISODate('2025-07-20'), comentario: 'Filme que me fez pensar muito.', usuario_id: 58, filme_id: 50 },
  { _id: 728, nota: 9.5, data_avaliacao: ISODate('2023-03-26'), comentario: 'História envolvente.', usuario_id: 28, filme_id: 225 },
  { _id: 729, nota: 8.2, data_avaliacao: ISODate('2024-03-19'), comentario: 'Narrativa envolvente.', usuario_id: 7, filme_id: 9 },
  { _id: 730, nota: 9.1, data_avaliacao: ISODate('2023-03-21'), comentario: 'Perfeição absoluta!', usuario_id: 73, filme_id: 145 },
  { _id: 731, nota: 6.8, data_avaliacao: ISODate('2025-04-05'), comentario: 'Boa adaptação do livro.', usuario_id: 74, filme_id: 224 },
  { _id: 732, nota: 9.7, data_avaliacao: ISODate('2025-02-13'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 2, filme_id: 76 },
  { _id: 733, nota: 7.2, data_avaliacao: ISODate('2023-07-15'), comentario: 'Thriller bem construído.', usuario_id: 67, filme_id: 1 },
  { _id: 734, nota: 7.8, data_avaliacao: ISODate('2024-08-08'), comentario: 'Drama poderoso e emocionante.', usuario_id: 80, filme_id: 281 },
  { _id: 735, nota: 6.4, data_avaliacao: ISODate('2023-03-25'), comentario: 'Atuações memoráveis.', usuario_id: 43, filme_id: 300 },
  { _id: 736, nota: 8.5, data_avaliacao: ISODate('2024-08-28'), comentario: 'Filme que marcou gerações.', usuario_id: 5, filme_id: 248 },
  { _id: 737, nota: 6.8, data_avaliacao: ISODate('2025-09-15'), comentario: 'Drama poderoso e emocionante.', usuario_id: 51, filme_id: 263 },
  { _id: 738, nota: 8.9, data_avaliacao: ISODate('2023-05-06'), comentario: 'Thriller bem construído.', usuario_id: 20, filme_id: 18 },
  { _id: 739, nota: 6.7, data_avaliacao: ISODate('2024-09-10'), comentario: 'Filme que marcou gerações.', usuario_id: 67, filme_id: 64 },
  { _id: 740, nota: 9.4, data_avaliacao: ISODate('2024-12-11'), comentario: 'Narrativa envolvente.', usuario_id: 3, filme_id: 143 },
  { _id: 741, nota: 9.6, data_avaliacao: ISODate('2023-03-17'), comentario: 'Filme épico!', usuario_id: 52, filme_id: 264 },
  { _id: 742, nota: 8.7, data_avaliacao: ISODate('2025-09-26'), comentario: 'Entretenimento garantido.', usuario_id: 31, filme_id: 145 },
  { _id: 743, nota: 8.9, data_avaliacao: ISODate('2025-04-20'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 51, filme_id: 285 },
  { _id: 744, nota: 8.6, data_avaliacao: ISODate('2025-04-02'), comentario: 'Suspense envolvente.', usuario_id: 47, filme_id: 274 },
  { _id: 745, nota: 9.7, data_avaliacao: ISODate('2024-05-07'), comentario: 'Excelente produção!', usuario_id: 28, filme_id: 58 },
  { _id: 746, nota: 6.7, data_avaliacao: ISODate('2023-12-01'), comentario: 'Filme épico!', usuario_id: 43, filme_id: 65 },
  { _id: 747, nota: 7.3, data_avaliacao: ISODate('2023-06-22'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 1, filme_id: 40 },
  { _id: 748, nota: 8.1, data_avaliacao: ISODate('2023-03-03'), comentario: 'Perfeição absoluta!', usuario_id: 51, filme_id: 187 },
  { _id: 749, nota: 6.3, data_avaliacao: ISODate('2023-04-02'), comentario: 'Boa adaptação do livro.', usuario_id: 78, filme_id: 20 },
  { _id: 750, nota: 6.8, data_avaliacao: ISODate('2025-10-31'), comentario: 'Filme incrível!', usuario_id: 67, filme_id: 12 },
  { _id: 751, nota: 6.8, data_avaliacao: ISODate('2025-01-15'), comentario: 'Superou minhas expectativas!', usuario_id: 5, filme_id: 108 },
  { _id: 752, nota: 9.5, data_avaliacao: ISODate('2025-11-25'), comentario: 'Filme incrível!', usuario_id: 61, filme_id: 149 },
  { _id: 753, nota: 8.5, data_avaliacao: ISODate('2025-12-03'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 55, filme_id: 101 },
  { _id: 754, nota: 7.7, data_avaliacao: ISODate('2024-10-30'), comentario: 'Boa história, boa atuação.', usuario_id: 25, filme_id: 25 },
  { _id: 755, nota: 6.5, data_avaliacao: ISODate('2023-07-15'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 2, filme_id: 63 },
  { _id: 756, nota: 8.5, data_avaliacao: ISODate('2023-12-16'), comentario: 'Suspense envolvente.', usuario_id: 68, filme_id: 154 },
  { _id: 757, nota: 9.4, data_avaliacao: ISODate('2023-07-26'), comentario: 'Perfeição absoluta!', usuario_id: 43, filme_id: 238 },
  { _id: 758, nota: 9.9, data_avaliacao: ISODate('2024-08-18'), comentario: 'Comédia divertida.', usuario_id: 75, filme_id: 6 },
  { _id: 759, nota: 8.6, data_avaliacao: ISODate('2025-12-23'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 42, filme_id: 263 },
  { _id: 760, nota: 9.3, data_avaliacao: ISODate('2023-10-03'), comentario: 'Recomendo!', usuario_id: 23, filme_id: 89 },
  { _id: 761, nota: 8.4, data_avaliacao: ISODate('2024-04-29'), comentario: 'Filme incrível!', usuario_id: 43, filme_id: 215 },
  { _id: 762, nota: 6.0, data_avaliacao: ISODate('2024-09-17'), comentario: 'Thriller bem construído.', usuario_id: 31, filme_id: 291 },
  { _id: 763, nota: 7.0, data_avaliacao: ISODate('2023-01-09'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 72, filme_id: 255 },
  { _id: 764, nota: 8.3, data_avaliacao: ISODate('2024-03-20'), comentario: 'Drama poderoso e emocionante.', usuario_id: 13, filme_id: 112 },
  { _id: 765, nota: 6.9, data_avaliacao: ISODate('2025-05-19'), comentario: 'Atuações memoráveis.', usuario_id: 47, filme_id: 241 },
  { _id: 766, nota: 9.3, data_avaliacao: ISODate('2025-05-30'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 70, filme_id: 24 },
  { _id: 767, nota: 8.6, data_avaliacao: ISODate('2025-04-12'), comentario: 'Suspense envolvente.', usuario_id: 27, filme_id: 58 },
  { _id: 768, nota: 8.7, data_avaliacao: ISODate('2025-09-05'), comentario: 'Excelente produção!', usuario_id: 72, filme_id: 10 },
  { _id: 769, nota: 9.1, data_avaliacao: ISODate('2024-12-17'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 43, filme_id: 114 },
  { _id: 770, nota: 7.9, data_avaliacao: ISODate('2025-10-04'), comentario: 'Filme épico!', usuario_id: 59, filme_id: 237 },
  { _id: 771, nota: 7.5, data_avaliacao: ISODate('2023-06-18'), comentario: 'Comédia divertida.', usuario_id: 3, filme_id: 139 },
  { _id: 772, nota: 9.0, data_avaliacao: ISODate('2023-09-17'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 20, filme_id: 156 },
  { _id: 773, nota: 6.5, data_avaliacao: ISODate('2025-08-23'), comentario: 'Filme incrível!', usuario_id: 57, filme_id: 276 },
  { _id: 774, nota: 8.7, data_avaliacao: ISODate('2024-07-06'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 23, filme_id: 11 },
  { _id: 775, nota: 8.8, data_avaliacao: ISODate('2024-07-11'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 8, filme_id: 137 },
  { _id: 776, nota: 6.8, data_avaliacao: ISODate('2025-07-07'), comentario: 'Drama bem construído.', usuario_id: 63, filme_id: 177 },
  { _id: 777, nota: 6.2, data_avaliacao: ISODate('2023-08-31'), comentario: 'Narrativa envolvente.', usuario_id: 50, filme_id: 107 },
  { _id: 778, nota: 7.2, data_avaliacao: ISODate('2023-01-11'), comentario: 'Narrativa envolvente.', usuario_id: 65, filme_id: 211 },
  { _id: 779, nota: 8.6, data_avaliacao: ISODate('2024-02-24'), comentario: 'Entretenimento garantido.', usuario_id: 73, filme_id: 281 },
  { _id: 780, nota: 7.1, data_avaliacao: ISODate('2023-03-28'), comentario: 'Atuações memoráveis.', usuario_id: 8, filme_id: 9 },
  { _id: 781, nota: 9.9, data_avaliacao: ISODate('2023-02-02'), comentario: 'Atuações memoráveis.', usuario_id: 42, filme_id: 292 },
  { _id: 782, nota: 8.7, data_avaliacao: ISODate('2024-07-29'), comentario: 'Filme incrível!', usuario_id: 67, filme_id: 284 },
  { _id: 783, nota: 7.0, data_avaliacao: ISODate('2024-04-15'), comentario: 'Visualmente deslumbrante.', usuario_id: 76, filme_id: 173 },
  { _id: 784, nota: 6.2, data_avaliacao: ISODate('2024-01-03'), comentario: 'História envolvente.', usuario_id: 80, filme_id: 187 },
  { _id: 785, nota: 9.1, data_avaliacao: ISODate('2024-10-01'), comentario: 'Recomendo!', usuario_id: 70, filme_id: 52 },
  { _id: 786, nota: 7.2, data_avaliacao: ISODate('2023-12-04'), comentario: 'Excelente produção!', usuario_id: 66, filme_id: 144 },
  { _id: 787, nota: 7.0, data_avaliacao: ISODate('2023-02-16'), comentario: 'Visualmente deslumbrante.', usuario_id: 45, filme_id: 116 },
  { _id: 788, nota: 9.6, data_avaliacao: ISODate('2024-02-14'), comentario: 'Excelente produção!', usuario_id: 58, filme_id: 161 },
  { _id: 789, nota: 7.2, data_avaliacao: ISODate('2024-01-08'), comentario: 'Narrativa envolvente.', usuario_id: 10, filme_id: 165 },
  { _id: 790, nota: 7.3, data_avaliacao: ISODate('2025-11-29'), comentario: 'Drama bem construído.', usuario_id: 37, filme_id: 73 },
  { _id: 791, nota: 6.0, data_avaliacao: ISODate('2023-01-21'), comentario: 'Entretenimento garantido.', usuario_id: 44, filme_id: 70 },
  { _id: 792, nota: 7.2, data_avaliacao: ISODate('2024-02-13'), comentario: 'Filme épico!', usuario_id: 57, filme_id: 72 },
  { _id: 793, nota: 6.3, data_avaliacao: ISODate('2025-02-17'), comentario: 'Narrativa envolvente.', usuario_id: 48, filme_id: 288 },
  { _id: 794, nota: 7.1, data_avaliacao: ISODate('2025-12-27'), comentario: 'Filme incrível!', usuario_id: 75, filme_id: 18 },
  { _id: 795, nota: 6.9, data_avaliacao: ISODate('2024-08-14'), comentario: 'Thriller bem construído.', usuario_id: 57, filme_id: 68 },
  { _id: 796, nota: 9.1, data_avaliacao: ISODate('2025-08-09'), comentario: 'Excelente produção!', usuario_id: 37, filme_id: 293 },
  { _id: 797, nota: 7.5, data_avaliacao: ISODate('2025-10-15'), comentario: 'Ação de primeira qualidade.', usuario_id: 69, filme_id: 38 },
  { _id: 798, nota: 9.3, data_avaliacao: ISODate('2025-07-27'), comentario: 'Obra-prima do cinema!', usuario_id: 68, filme_id: 252 },
  { _id: 799, nota: 6.1, data_avaliacao: ISODate('2023-10-29'), comentario: 'Visualmente deslumbrante.', usuario_id: 22, filme_id: 55 },
  { _id: 800, nota: 6.1, data_avaliacao: ISODate('2024-02-28'), comentario: 'Suspense envolvente.', usuario_id: 42, filme_id: 53 },
  { _id: 801, nota: 8.4, data_avaliacao: ISODate('2023-10-29'), comentario: 'Superou minhas expectativas!', usuario_id: 65, filme_id: 20 },
  { _id: 802, nota: 8.4, data_avaliacao: ISODate('2025-05-05'), comentario: 'Drama bem construído.', usuario_id: 51, filme_id: 180 },
  { _id: 803, nota: 9.9, data_avaliacao: ISODate('2023-01-28'), comentario: 'História envolvente.', usuario_id: 29, filme_id: 137 },
  { _id: 804, nota: 7.0, data_avaliacao: ISODate('2025-06-16'), comentario: 'Perfeição absoluta!', usuario_id: 51, filme_id: 122 },
  { _id: 805, nota: 9.8, data_avaliacao: ISODate('2025-07-22'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 15, filme_id: 15 },
  { _id: 806, nota: 7.8, data_avaliacao: ISODate('2023-05-31'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 49, filme_id: 123 },
  { _id: 807, nota: 10.0, data_avaliacao: ISODate('2024-01-07'), comentario: 'Não gostei muito.', usuario_id: 2, filme_id: 1 },
  { _id: 808, nota: 9.6, data_avaliacao: ISODate('2023-06-11'), comentario: 'Filme que marcou gerações.', usuario_id: 62, filme_id: 33 },
  { _id: 809, nota: 6.2, data_avaliacao: ISODate('2024-02-05'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 78, filme_id: 5 },
  { _id: 810, nota: 7.2, data_avaliacao: ISODate('2023-10-21'), comentario: 'Boa adaptação do livro.', usuario_id: 55, filme_id: 42 },
  { _id: 811, nota: 9.8, data_avaliacao: ISODate('2023-12-09'), comentario: 'Filme incrível!', usuario_id: 46, filme_id: 278 },
  { _id: 812, nota: 7.6, data_avaliacao: ISODate('2025-08-18'), comentario: 'Drama bem construído.', usuario_id: 50, filme_id: 149 },
  { _id: 813, nota: 9.4, data_avaliacao: ISODate('2025-01-30'), comentario: 'Narrativa envolvente.', usuario_id: 17, filme_id: 264 },
  { _id: 814, nota: 6.3, data_avaliacao: ISODate('2024-06-29'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 14, filme_id: 47 },
  { _id: 815, nota: 9.0, data_avaliacao: ISODate('2024-12-23'), comentario: 'Superou minhas expectativas!', usuario_id: 51, filme_id: 280 },
  { _id: 816, nota: 6.2, data_avaliacao: ISODate('2025-01-02'), comentario: 'Filme que me fez pensar muito.', usuario_id: 65, filme_id: 108 },
  { _id: 817, nota: 6.6, data_avaliacao: ISODate('2023-03-15'), comentario: 'Drama bem construído.', usuario_id: 28, filme_id: 67 },
  { _id: 818, nota: 9.6, data_avaliacao: ISODate('2024-07-27'), comentario: 'Perfeição absoluta!', usuario_id: 53, filme_id: 51 },
  { _id: 819, nota: 9.3, data_avaliacao: ISODate('2024-02-09'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 12, filme_id: 59 },
  { _id: 820, nota: 8.3, data_avaliacao: ISODate('2024-02-15'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 9, filme_id: 3 },
  { _id: 821, nota: 7.1, data_avaliacao: ISODate('2025-02-03'), comentario: 'Obra-prima do cinema!', usuario_id: 76, filme_id: 31 },
  { _id: 822, nota: 9.4, data_avaliacao: ISODate('2023-03-27'), comentario: 'Recomendo!', usuario_id: 36, filme_id: 180 },
  { _id: 823, nota: 6.0, data_avaliacao: ISODate('2023-12-19'), comentario: 'Filme épico!', usuario_id: 6, filme_id: 50 },
  { _id: 824, nota: 8.8, data_avaliacao: ISODate('2025-09-16'), comentario: 'Entretenimento garantido.', usuario_id: 10, filme_id: 53 },
  { _id: 825, nota: 6.6, data_avaliacao: ISODate('2025-08-28'), comentario: 'Entretenimento garantido.', usuario_id: 10, filme_id: 284 },
  { _id: 826, nota: 6.3, data_avaliacao: ISODate('2024-04-02'), comentario: 'Suspense envolvente.', usuario_id: 61, filme_id: 103 },
  { _id: 827, nota: 6.7, data_avaliacao: ISODate('2025-06-29'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 13, filme_id: 77 },
  { _id: 828, nota: 6.0, data_avaliacao: ISODate('2025-10-01'), comentario: 'Filme épico!', usuario_id: 62, filme_id: 214 },
  { _id: 829, nota: 9.6, data_avaliacao: ISODate('2025-01-22'), comentario: 'Comédia divertida.', usuario_id: 69, filme_id: 124 },
  { _id: 830, nota: 7.7, data_avaliacao: ISODate('2024-10-14'), comentario: 'Ação de primeira qualidade.', usuario_id: 6, filme_id: 96 },
  { _id: 831, nota: 8.0, data_avaliacao: ISODate('2023-05-25'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 30, filme_id: 92 },
  { _id: 832, nota: 7.6, data_avaliacao: ISODate('2023-10-12'), comentario: 'Superou minhas expectativas!', usuario_id: 11, filme_id: 254 },
  { _id: 833, nota: 8.3, data_avaliacao: ISODate('2023-01-14'), comentario: 'Thriller bem construído.', usuario_id: 77, filme_id: 240 },
  { _id: 834, nota: 8.7, data_avaliacao: ISODate('2025-06-09'), comentario: 'Narrativa envolvente.', usuario_id: 49, filme_id: 39 },
  { _id: 835, nota: 7.8, data_avaliacao: ISODate('2024-11-29'), comentario: 'História envolvente.', usuario_id: 56, filme_id: 132 },
  { _id: 836, nota: 7.1, data_avaliacao: ISODate('2024-10-07'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 33, filme_id: 215 },
  { _id: 837, nota: 6.2, data_avaliacao: ISODate('2025-03-12'), comentario: 'Suspense envolvente.', usuario_id: 77, filme_id: 280 },
  { _id: 838, nota: 9.4, data_avaliacao: ISODate('2023-02-23'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 54, filme_id: 53 },
  { _id: 839, nota: 8.1, data_avaliacao: ISODate('2024-03-14'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 69, filme_id: 149 },
  { _id: 840, nota: 8.8, data_avaliacao: ISODate('2025-12-21'), comentario: 'Excelente produção!', usuario_id: 61, filme_id: 145 },
  { _id: 841, nota: 7.4, data_avaliacao: ISODate('2023-06-06'), comentario: 'História envolvente.', usuario_id: 37, filme_id: 260 },
  { _id: 842, nota: 9.2, data_avaliacao: ISODate('2023-09-19'), comentario: 'Thriller bem construído.', usuario_id: 7, filme_id: 23 },
  { _id: 843, nota: 7.4, data_avaliacao: ISODate('2025-10-20'), comentario: 'Drama bem construído.', usuario_id: 65, filme_id: 38 },
  { _id: 844, nota: 9.2, data_avaliacao: ISODate('2023-11-22'), comentario: 'Boa adaptação do livro.', usuario_id: 58, filme_id: 206 },
  { _id: 845, nota: 7.7, data_avaliacao: ISODate('2024-01-15'), comentario: 'Não gostei muito.', usuario_id: 62, filme_id: 2 },
  { _id: 846, nota: 7.2, data_avaliacao: ISODate('2023-07-25'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 18, filme_id: 297 },
  { _id: 847, nota: 9.7, data_avaliacao: ISODate('2023-04-10'), comentario: 'Não gostei muito.', usuario_id: 49, filme_id: 57 },
  { _id: 848, nota: 6.9, data_avaliacao: ISODate('2024-07-18'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 52, filme_id: 50 },
  { _id: 849, nota: 9.4, data_avaliacao: ISODate('2023-06-17'), comentario: 'Superou minhas expectativas!', usuario_id: 68, filme_id: 136 },
  { _id: 850, nota: 7.4, data_avaliacao: ISODate('2025-07-29'), comentario: 'Filme que marcou gerações.', usuario_id: 34, filme_id: 187 },
  { _id: 851, nota: 6.0, data_avaliacao: ISODate('2024-05-17'), comentario: 'Boa adaptação do livro.', usuario_id: 23, filme_id: 196 },
  { _id: 852, nota: 8.5, data_avaliacao: ISODate('2025-11-13'), comentario: 'Perfeição absoluta!', usuario_id: 26, filme_id: 57 },
  { _id: 853, nota: 8.7, data_avaliacao: ISODate('2023-01-06'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 31, filme_id: 213 },
  { _id: 854, nota: 8.3, data_avaliacao: ISODate('2025-08-08'), comentario: 'História envolvente.', usuario_id: 20, filme_id: 260 },
  { _id: 855, nota: 8.4, data_avaliacao: ISODate('2023-03-31'), comentario: 'Recomendo!', usuario_id: 39, filme_id: 188 },
  { _id: 856, nota: 7.2, data_avaliacao: ISODate('2024-02-18'), comentario: 'Drama bem construído.', usuario_id: 79, filme_id: 164 },
  { _id: 857, nota: 9.1, data_avaliacao: ISODate('2025-08-02'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 46, filme_id: 169 },
  { _id: 858, nota: 9.8, data_avaliacao: ISODate('2023-05-07'), comentario: 'Filme que me fez pensar muito.', usuario_id: 11, filme_id: 163 },
  { _id: 859, nota: 7.1, data_avaliacao: ISODate('2024-01-19'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 74, filme_id: 268 },
  { _id: 860, nota: 7.9, data_avaliacao: ISODate('2024-08-30'), comentario: 'Recomendo!', usuario_id: 15, filme_id: 66 },
  { _id: 861, nota: 7.2, data_avaliacao: ISODate('2025-05-13'), comentario: 'Excelente produção!', usuario_id: 44, filme_id: 297 },
  { _id: 862, nota: 9.3, data_avaliacao: ISODate('2023-03-05'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 18, filme_id: 153 },
  { _id: 863, nota: 8.2, data_avaliacao: ISODate('2025-10-29'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 58, filme_id: 213 },
  { _id: 864, nota: 7.9, data_avaliacao: ISODate('2023-11-07'), comentario: 'Entretenimento garantido.', usuario_id: 61, filme_id: 117 },
  { _id: 865, nota: 8.5, data_avaliacao: ISODate('2023-05-29'), comentario: 'Atuações memoráveis.', usuario_id: 10, filme_id: 140 },
  { _id: 866, nota: 9.0, data_avaliacao: ISODate('2024-02-22'), comentario: 'Não gostei muito.', usuario_id: 75, filme_id: 228 },
  { _id: 867, nota: 6.5, data_avaliacao: ISODate('2023-02-03'), comentario: 'Perfeição absoluta!', usuario_id: 40, filme_id: 105 },
  { _id: 868, nota: 8.6, data_avaliacao: ISODate('2025-10-17'), comentario: 'Entretenimento garantido.', usuario_id: 53, filme_id: 96 },
  { _id: 869, nota: 6.4, data_avaliacao: ISODate('2023-09-24'), comentario: 'Comédia divertida.', usuario_id: 42, filme_id: 53 },
  { _id: 870, nota: 9.9, data_avaliacao: ISODate('2024-10-22'), comentario: 'Não gostei muito.', usuario_id: 22, filme_id: 56 },
  { _id: 871, nota: 9.7, data_avaliacao: ISODate('2023-11-29'), comentario: 'Superou minhas expectativas!', usuario_id: 7, filme_id: 193 },
  { _id: 872, nota: 7.2, data_avaliacao: ISODate('2025-07-19'), comentario: 'Excelente produção!', usuario_id: 3, filme_id: 4 },
  { _id: 873, nota: 8.6, data_avaliacao: ISODate('2023-07-21'), comentario: 'Filme que me fez pensar muito.', usuario_id: 67, filme_id: 179 },
  { _id: 874, nota: 9.9, data_avaliacao: ISODate('2025-01-24'), comentario: 'Muito bom!', usuario_id: 24, filme_id: 293 },
  { _id: 875, nota: 7.3, data_avaliacao: ISODate('2024-04-06'), comentario: 'Atuações memoráveis.', usuario_id: 47, filme_id: 273 },
  { _id: 876, nota: 6.7, data_avaliacao: ISODate('2024-07-21'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 34, filme_id: 279 },
  { _id: 877, nota: 7.4, data_avaliacao: ISODate('2023-09-01'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 39, filme_id: 291 },
  { _id: 878, nota: 6.1, data_avaliacao: ISODate('2023-05-03'), comentario: 'Recomendo!', usuario_id: 12, filme_id: 97 },
  { _id: 879, nota: 7.1, data_avaliacao: ISODate('2025-08-26'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 21, filme_id: 273 },
  { _id: 880, nota: 7.3, data_avaliacao: ISODate('2024-10-24'), comentario: 'Visualmente deslumbrante.', usuario_id: 2, filme_id: 69 },
  { _id: 881, nota: 9.3, data_avaliacao: ISODate('2023-04-08'), comentario: 'Narrativa envolvente.', usuario_id: 62, filme_id: 91 },
  { _id: 882, nota: 7.7, data_avaliacao: ISODate('2024-02-08'), comentario: 'Perfeição absoluta!', usuario_id: 20, filme_id: 55 },
  { _id: 883, nota: 9.5, data_avaliacao: ISODate('2025-08-11'), comentario: 'Visualmente deslumbrante.', usuario_id: 44, filme_id: 228 },
  { _id: 884, nota: 6.5, data_avaliacao: ISODate('2023-02-09'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 65, filme_id: 287 },
  { _id: 885, nota: 8.6, data_avaliacao: ISODate('2023-01-24'), comentario: 'Muito bom!', usuario_id: 12, filme_id: 265 },
  { _id: 886, nota: 6.5, data_avaliacao: ISODate('2024-11-21'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 9, filme_id: 247 },
  { _id: 887, nota: 6.7, data_avaliacao: ISODate('2023-08-06'), comentario: 'Comédia divertida.', usuario_id: 65, filme_id: 271 },
  { _id: 888, nota: 7.0, data_avaliacao: ISODate('2024-07-07'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 51, filme_id: 107 },
  { _id: 889, nota: 8.9, data_avaliacao: ISODate('2025-02-06'), comentario: 'Superou minhas expectativas!', usuario_id: 59, filme_id: 121 },
  { _id: 890, nota: 9.8, data_avaliacao: ISODate('2025-11-09'), comentario: 'Filme que marcou gerações.', usuario_id: 34, filme_id: 49 },
  { _id: 891, nota: 6.8, data_avaliacao: ISODate('2025-09-17'), comentario: 'Atuações memoráveis.', usuario_id: 3, filme_id: 116 },
  { _id: 892, nota: 7.6, data_avaliacao: ISODate('2024-01-14'), comentario: 'Suspense envolvente.', usuario_id: 5, filme_id: 192 },
  { _id: 893, nota: 8.4, data_avaliacao: ISODate('2023-09-09'), comentario: 'Muito bom!', usuario_id: 55, filme_id: 297 },
  { _id: 894, nota: 7.3, data_avaliacao: ISODate('2023-09-25'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 55, filme_id: 243 },
  { _id: 895, nota: 7.5, data_avaliacao: ISODate('2025-07-24'), comentario: 'Recomendo!', usuario_id: 9, filme_id: 192 },
  { _id: 896, nota: 9.7, data_avaliacao: ISODate('2024-02-29'), comentario: 'Suspense envolvente.', usuario_id: 74, filme_id: 236 },
  { _id: 897, nota: 8.6, data_avaliacao: ISODate('2024-10-13'), comentario: 'Filme épico!', usuario_id: 16, filme_id: 107 },
  { _id: 898, nota: 7.5, data_avaliacao: ISODate('2024-06-15'), comentario: 'História envolvente.', usuario_id: 58, filme_id: 13 },
  { _id: 899, nota: 9.8, data_avaliacao: ISODate('2025-03-16'), comentario: 'Boa adaptação do livro.', usuario_id: 73, filme_id: 248 },
  { _id: 900, nota: 6.6, data_avaliacao: ISODate('2025-03-20'), comentario: 'Drama poderoso e emocionante.', usuario_id: 35, filme_id: 193 },
  { _id: 901, nota: 6.0, data_avaliacao: ISODate('2024-11-19'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 44, filme_id: 76 },
  { _id: 902, nota: 9.8, data_avaliacao: ISODate('2023-08-05'), comentario: 'Recomendo!', usuario_id: 68, filme_id: 82 },
  { _id: 903, nota: 8.4, data_avaliacao: ISODate('2023-06-30'), comentario: 'Excelente produção!', usuario_id: 63, filme_id: 197 },
  { _id: 904, nota: 8.3, data_avaliacao: ISODate('2025-03-04'), comentario: 'Ação de primeira qualidade.', usuario_id: 48, filme_id: 244 },
  { _id: 905, nota: 9.5, data_avaliacao: ISODate('2024-12-01'), comentario: 'Boa adaptação do livro.', usuario_id: 47, filme_id: 159 },
  { _id: 906, nota: 7.5, data_avaliacao: ISODate('2024-09-26'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 61, filme_id: 114 },
  { _id: 907, nota: 7.2, data_avaliacao: ISODate('2025-10-14'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 55, filme_id: 46 },
  { _id: 908, nota: 9.8, data_avaliacao: ISODate('2025-08-04'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 43, filme_id: 8 },
  { _id: 909, nota: 6.5, data_avaliacao: ISODate('2025-01-18'), comentario: 'Thriller bem construído.', usuario_id: 65, filme_id: 198 },
  { _id: 910, nota: 8.0, data_avaliacao: ISODate('2024-01-15'), comentario: 'Entretenimento garantido.', usuario_id: 56, filme_id: 168 },
  { _id: 911, nota: 8.8, data_avaliacao: ISODate('2024-01-19'), comentario: 'Drama bem construído.', usuario_id: 31, filme_id: 218 },
  { _id: 912, nota: 9.5, data_avaliacao: ISODate('2025-05-10'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 23, filme_id: 190 },
  { _id: 913, nota: 8.6, data_avaliacao: ISODate('2025-12-01'), comentario: 'Boa adaptação do livro.', usuario_id: 77, filme_id: 268 },
  { _id: 914, nota: 8.4, data_avaliacao: ISODate('2024-09-22'), comentario: 'Boa história, boa atuação.', usuario_id: 16, filme_id: 75 },
  { _id: 915, nota: 9.2, data_avaliacao: ISODate('2025-03-09'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 31, filme_id: 170 },
  { _id: 916, nota: 6.4, data_avaliacao: ISODate('2024-11-22'), comentario: 'Entretenimento garantido.', usuario_id: 22, filme_id: 108 },
  { _id: 917, nota: 9.1, data_avaliacao: ISODate('2023-05-31'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 34, filme_id: 193 },
  { _id: 918, nota: 9.1, data_avaliacao: ISODate('2023-08-21'), comentario: 'História envolvente.', usuario_id: 19, filme_id: 300 },
  { _id: 919, nota: 8.2, data_avaliacao: ISODate('2025-08-26'), comentario: 'Perfeição absoluta!', usuario_id: 72, filme_id: 81 },
  { _id: 920, nota: 9.0, data_avaliacao: ISODate('2025-10-01'), comentario: 'Filme épico!', usuario_id: 43, filme_id: 109 },
  { _id: 921, nota: 9.3, data_avaliacao: ISODate('2023-08-24'), comentario: 'Superou minhas expectativas!', usuario_id: 49, filme_id: 284 },
  { _id: 922, nota: 8.4, data_avaliacao: ISODate('2024-12-07'), comentario: 'Narrativa envolvente.', usuario_id: 11, filme_id: 103 },
  { _id: 923, nota: 7.1, data_avaliacao: ISODate('2025-08-24'), comentario: 'Muito bom!', usuario_id: 37, filme_id: 114 },
  { _id: 924, nota: 6.5, data_avaliacao: ISODate('2023-01-27'), comentario: 'Entretenimento garantido.', usuario_id: 13, filme_id: 113 },
  { _id: 925, nota: 9.5, data_avaliacao: ISODate('2025-01-12'), comentario: 'Ação de primeira qualidade.', usuario_id: 72, filme_id: 5 },
  { _id: 926, nota: 6.7, data_avaliacao: ISODate('2025-08-03'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 7, filme_id: 226 },
  { _id: 927, nota: 9.5, data_avaliacao: ISODate('2024-06-27'), comentario: 'Não gostei muito.', usuario_id: 20, filme_id: 218 },
  { _id: 928, nota: 6.6, data_avaliacao: ISODate('2025-11-11'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 50, filme_id: 3 },
  { _id: 929, nota: 8.5, data_avaliacao: ISODate('2025-04-23'), comentario: 'Visualmente deslumbrante.', usuario_id: 5, filme_id: 55 },
  { _id: 930, nota: 6.7, data_avaliacao: ISODate('2023-07-13'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 52, filme_id: 76 },
  { _id: 931, nota: 8.4, data_avaliacao: ISODate('2023-12-30'), comentario: 'Perfeição absoluta!', usuario_id: 13, filme_id: 2 },
  { _id: 932, nota: 9.5, data_avaliacao: ISODate('2025-01-08'), comentario: 'Filme incrível!', usuario_id: 64, filme_id: 46 },
  { _id: 933, nota: 9.1, data_avaliacao: ISODate('2024-08-16'), comentario: 'Obra-prima do cinema!', usuario_id: 60, filme_id: 86 },
  { _id: 934, nota: 8.8, data_avaliacao: ISODate('2024-01-06'), comentario: 'Boa adaptação do livro.', usuario_id: 64, filme_id: 261 },
  { _id: 935, nota: 7.2, data_avaliacao: ISODate('2025-09-20'), comentario: 'Boa história, boa atuação.', usuario_id: 58, filme_id: 273 },
  { _id: 936, nota: 8.5, data_avaliacao: ISODate('2024-04-18'), comentario: 'Filme incrível!', usuario_id: 1, filme_id: 191 },
  { _id: 937, nota: 9.4, data_avaliacao: ISODate('2024-03-21'), comentario: 'Thriller bem construído.', usuario_id: 70, filme_id: 156 },
  { _id: 938, nota: 9.6, data_avaliacao: ISODate('2024-11-12'), comentario: 'Boa adaptação do livro.', usuario_id: 57, filme_id: 193 },
  { _id: 939, nota: 6.9, data_avaliacao: ISODate('2023-11-25'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 72, filme_id: 193 },
  { _id: 940, nota: 8.4, data_avaliacao: ISODate('2023-04-03'), comentario: 'Ação de primeira qualidade.', usuario_id: 71, filme_id: 249 },
  { _id: 941, nota: 7.4, data_avaliacao: ISODate('2023-02-09'), comentario: 'Visualmente deslumbrante.', usuario_id: 2, filme_id: 286 },
  { _id: 942, nota: 7.6, data_avaliacao: ISODate('2024-10-13'), comentario: 'Entretenimento garantido.', usuario_id: 24, filme_id: 73 },
  { _id: 943, nota: 6.3, data_avaliacao: ISODate('2024-07-14'), comentario: 'Drama bem construído.', usuario_id: 48, filme_id: 257 },
  { _id: 944, nota: 7.2, data_avaliacao: ISODate('2025-10-26'), comentario: 'Ação de primeira qualidade.', usuario_id: 72, filme_id: 52 },
  { _id: 945, nota: 9.9, data_avaliacao: ISODate('2025-10-18'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 36, filme_id: 44 },
  { _id: 946, nota: 8.0, data_avaliacao: ISODate('2023-05-11'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 63, filme_id: 210 },
  { _id: 947, nota: 6.2, data_avaliacao: ISODate('2024-06-05'), comentario: 'Visualmente deslumbrante.', usuario_id: 30, filme_id: 132 },
  { _id: 948, nota: 6.8, data_avaliacao: ISODate('2023-08-14'), comentario: 'Narrativa envolvente.', usuario_id: 64, filme_id: 109 },
  { _id: 949, nota: 9.1, data_avaliacao: ISODate('2025-01-22'), comentario: 'Visualmente deslumbrante.', usuario_id: 5, filme_id: 82 },
  { _id: 950, nota: 6.0, data_avaliacao: ISODate('2023-07-06'), comentario: 'Visualmente deslumbrante.', usuario_id: 20, filme_id: 88 },
  { _id: 951, nota: 7.0, data_avaliacao: ISODate('2023-09-15'), comentario: 'Boa história, boa atuação.', usuario_id: 56, filme_id: 241 },
  { _id: 952, nota: 7.1, data_avaliacao: ISODate('2025-12-16'), comentario: 'História envolvente.', usuario_id: 64, filme_id: 215 },
  { _id: 953, nota: 8.3, data_avaliacao: ISODate('2024-03-01'), comentario: 'Recomendo!', usuario_id: 68, filme_id: 67 },
  { _id: 954, nota: 7.1, data_avaliacao: ISODate('2024-10-03'), comentario: 'Filme que todo cinéfilo deveria assistir.', usuario_id: 6, filme_id: 52 },
  { _id: 955, nota: 9.3, data_avaliacao: ISODate('2025-03-15'), comentario: 'Filme incrível!', usuario_id: 62, filme_id: 249 },
  { _id: 956, nota: 6.6, data_avaliacao: ISODate('2025-11-23'), comentario: 'Atuações memoráveis.', usuario_id: 55, filme_id: 224 },
  { _id: 957, nota: 7.9, data_avaliacao: ISODate('2024-03-17'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 66, filme_id: 75 },
  { _id: 958, nota: 8.9, data_avaliacao: ISODate('2023-11-11'), comentario: 'Boa história, boa atuação.', usuario_id: 77, filme_id: 66 },
  { _id: 959, nota: 7.4, data_avaliacao: ISODate('2024-01-30'), comentario: 'Ação de primeira qualidade.', usuario_id: 48, filme_id: 75 },
  { _id: 960, nota: 6.7, data_avaliacao: ISODate('2023-07-26'), comentario: 'História envolvente.', usuario_id: 36, filme_id: 163 },
  { _id: 961, nota: 9.2, data_avaliacao: ISODate('2025-05-19'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 31, filme_id: 171 },
  { _id: 962, nota: 7.5, data_avaliacao: ISODate('2025-05-28'), comentario: 'Drama poderoso e emocionante.', usuario_id: 39, filme_id: 51 },
  { _id: 963, nota: 8.8, data_avaliacao: ISODate('2024-07-12'), comentario: 'Comédia divertida.', usuario_id: 79, filme_id: 80 },
  { _id: 964, nota: 10.0, data_avaliacao: ISODate('2025-03-15'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 7, filme_id: 242 },
  { _id: 965, nota: 8.3, data_avaliacao: ISODate('2024-12-27'), comentario: 'Não gostei muito.', usuario_id: 36, filme_id: 280 },
  { _id: 966, nota: 7.8, data_avaliacao: ISODate('2025-02-24'), comentario: 'Obra-prima do cinema!', usuario_id: 31, filme_id: 69 },
  { _id: 967, nota: 7.0, data_avaliacao: ISODate('2024-11-04'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 52, filme_id: 48 },
  { _id: 968, nota: 8.4, data_avaliacao: ISODate('2023-09-16'), comentario: 'Recomendo!', usuario_id: 14, filme_id: 136 },
  { _id: 969, nota: 6.5, data_avaliacao: ISODate('2025-04-20'), comentario: 'História envolvente.', usuario_id: 39, filme_id: 98 },
  { _id: 970, nota: 9.8, data_avaliacao: ISODate('2023-01-27'), comentario: 'Narrativa envolvente.', usuario_id: 53, filme_id: 276 },
  { _id: 971, nota: 9.8, data_avaliacao: ISODate('2024-09-25'), comentario: 'Entretenimento garantido.', usuario_id: 59, filme_id: 58 },
  { _id: 972, nota: 8.4, data_avaliacao: ISODate('2025-06-15'), comentario: 'Boa história, boa atuação.', usuario_id: 76, filme_id: 175 },
  { _id: 973, nota: 7.0, data_avaliacao: ISODate('2024-09-24'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 33, filme_id: 114 },
  { _id: 974, nota: 9.9, data_avaliacao: ISODate('2024-04-04'), comentario: 'Narrativa envolvente.', usuario_id: 72, filme_id: 218 },
  { _id: 975, nota: 9.9, data_avaliacao: ISODate('2023-11-25'), comentario: 'Um dos melhores filmes que já vi!', usuario_id: 74, filme_id: 132 },
  { _id: 976, nota: 6.1, data_avaliacao: ISODate('2024-02-21'), comentario: 'Filme épico!', usuario_id: 54, filme_id: 91 },
  { _id: 977, nota: 6.8, data_avaliacao: ISODate('2025-08-02'), comentario: 'Thriller bem construído.', usuario_id: 55, filme_id: 251 },
  { _id: 978, nota: 9.8, data_avaliacao: ISODate('2023-11-27'), comentario: 'Filme interessante, vale a pena assistir.', usuario_id: 47, filme_id: 33 },
  { _id: 979, nota: 7.0, data_avaliacao: ISODate('2024-09-06'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 41, filme_id: 261 },
  { _id: 980, nota: 9.2, data_avaliacao: ISODate('2024-07-01'), comentario: 'Ação de primeira qualidade.', usuario_id: 10, filme_id: 77 },
  { _id: 981, nota: 9.0, data_avaliacao: ISODate('2025-07-28'), comentario: 'Filme épico!', usuario_id: 72, filme_id: 299 },
  { _id: 982, nota: 7.2, data_avaliacao: ISODate('2023-10-09'), comentario: 'Filme que marcou gerações.', usuario_id: 3, filme_id: 86 },
  { _id: 983, nota: 8.1, data_avaliacao: ISODate('2024-07-11'), comentario: 'Obra-prima do cinema!', usuario_id: 51, filme_id: 287 },
  { _id: 984, nota: 9.4, data_avaliacao: ISODate('2025-11-01'), comentario: 'Thriller bem construído.', usuario_id: 10, filme_id: 166 },
  { _id: 985, nota: 9.5, data_avaliacao: ISODate('2025-11-19'), comentario: 'Superou minhas expectativas!', usuario_id: 37, filme_id: 165 },
  { _id: 986, nota: 10.0, data_avaliacao: ISODate('2025-07-09'), comentario: 'Entretenimento garantido.', usuario_id: 14, filme_id: 139 },
  { _id: 987, nota: 9.0, data_avaliacao: ISODate('2025-05-24'), comentario: 'Boa história, boa atuação.', usuario_id: 3, filme_id: 155 },
  { _id: 988, nota: 9.7, data_avaliacao: ISODate('2024-04-22'), comentario: 'Filme épico!', usuario_id: 56, filme_id: 185 },
  { _id: 989, nota: 8.0, data_avaliacao: ISODate('2024-02-28'), comentario: 'Não gostei muito.', usuario_id: 50, filme_id: 164 },
  { _id: 990, nota: 10.0, data_avaliacao: ISODate('2023-11-26'), comentario: 'Filme que me fez pensar muito.', usuario_id: 17, filme_id: 271 },
  { _id: 991, nota: 8.3, data_avaliacao: ISODate('2025-04-06'), comentario: 'Filme épico!', usuario_id: 50, filme_id: 287 },
  { _id: 992, nota: 7.6, data_avaliacao: ISODate('2025-03-18'), comentario: 'Boa história, boa atuação.', usuario_id: 23, filme_id: 189 },
  { _id: 993, nota: 7.7, data_avaliacao: ISODate('2024-05-31'), comentario: 'História envolvente.', usuario_id: 74, filme_id: 249 },
  { _id: 994, nota: 7.9, data_avaliacao: ISODate('2023-08-14'), comentario: 'Drama poderoso e emocionante.', usuario_id: 44, filme_id: 222 },
  { _id: 995, nota: 9.7, data_avaliacao: ISODate('2024-01-31'), comentario: 'Bom filme, mas não é memorável.', usuario_id: 49, filme_id: 273 },
  { _id: 996, nota: 9.6, data_avaliacao: ISODate('2025-05-14'), comentario: 'Filme ok, mas esperava mais.', usuario_id: 66, filme_id: 297 },
  { _id: 997, nota: 10.0, data_avaliacao: ISODate('2024-09-01'), comentario: 'Entretenimento garantido.', usuario_id: 65, filme_id: 160 },
  { _id: 998, nota: 6.3, data_avaliacao: ISODate('2024-04-11'), comentario: 'Efeitos visuais impressionantes.', usuario_id: 20, filme_id: 101 },
  { _id: 999, nota: 6.9, data_avaliacao: ISODate('2023-01-18'), comentario: 'Drama bem construído.', usuario_id: 4, filme_id: 139 },
  { _id: 1000, nota: 7.2, data_avaliacao: ISODate('2025-12-01'), comentario: 'Excelente produção!', usuario_id: 29, filme_id: 239 }  ], { ordered: false });

print("\n============================================");
print("Inserção de dados concluída!");
print("============================================\n");
print("Diretores: " + db.diretores.countDocuments());
print("Atores: " + db.atores.countDocuments());
print("Gêneros: " + db.generos.countDocuments());
print("Filmes: " + db.filmes.countDocuments());
print("Usuários: " + db.usuarios.countDocuments());
print("Listas: " + db.listas.countDocuments());
print("Avaliações: " + db.avaliacoes.countDocuments());