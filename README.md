# Crud Local
# Biblioteca que faz CRUD usando array de objetos e localStorage.

# Explicação para iniciantes:

Basicamente, cada item que você criar, ficará salvo no seu navegador localmente, mesmo se você fechar ele.Tudo isso graças ao localStorage, ele pega os itens do array de objetos e salva localmente,
é uma forma de fazer CRUD simplificada e menos verbosa.

# Modo de  uso: 

getAll(); -- Retorna todos os itens criados ou existentes e suas respectivas propriedades.

create(); -- Cria o objeto, Exemplo myCrud.create({ nome: "joao", email:"abcde@gmail.com"}) 

# Observação: o primeiro item criado tem o id de 0, cada novo item é incrementado 1.

update(id, newData) -- Atualiza por id e insere a nova data digitada.

Exemplo: myCrud.update(0, { nome:"Miquéias"}) -- Retorna { nome: "Miquéias", email:"abcde@gmail.com"}

getByName(name) -- Pega SOMENTE se houver name.

Exemplo: myCrud.create({ name: "Miqueias", name:"Joao"}); myCrud.getByName("Miqueias")
Isso retorna { name:"Miqueias" id: 0};

getById(id) -- Pega por id, Exemplo: myCrud.getById(0) -- {name:"Miqueias", id: 0}

delete(id) -- Apaga por id, Exemplo: myCrud.delete(0); -- Sobra só {name:"Joao" id: 1}

clearData() -- Apaga tudo, seta o id para 0, limpa o array de objetos e também limpa o localStorage.

# Os métodos create(), update() e delete são encadeavéis.

Exemplo: myCrud.create().update().delete();