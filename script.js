/*const gridSection = document.getElementsByClassName('grid-section');
const gridSectionQuery = document.querrySelectorAll('.grid-section');

console.log(gridSection); // Retorna uma HTMLCollection com os elementos de classe "grid-section"
console.log(gridSection[0]); // Retorna o primeiro elemento da lista */

const pegarHeader = document.getElementById('cabecalho');
console.log(pegarHeader)

const pegarGridSection = document.getElementsByClassName('grid-section')
console.log(pegarGridSection)

const pegarGridSection2 = document.querySelectorAll('.grid-section')
console.log(pegarGridSection2)

const pegarGridSection3 = document.getElementsByClassName('grid-section')
console.log(pegarGridSection3[0])

const pegarImagem = document.getElementsByTagName('img')
console.log(pegarImagem)

const pegarP = document.querySelector('.grid-section')
console.log(pegarP)


const pegarA = document.querySelector('#contato a').href
console.log(pegarA)

const pegarTodosGrid = document.querySelectorAll('h2')
console.log(pegarTodosGrid)


const ver = document.querySelectorAll('footer > a' || 'main > a')
console.log(ver)

pegarTodosGrid.forEach((gridItem) => {
  gridItem.classList.add('h2');
  const conteudo = gridItem.innerText;
  console.log(conteudo);
});