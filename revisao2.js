const produtos = ['faca', 'acerola', 'carro', 'açai', 'moto', 'alface']

console.log('todos os produtos')
console.log(produtos)

console.log('produtos que começam com a lreta A')
console.log(produtos.filter(p => p.toLowerCase().startsWith('a')));
