document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.carousel-slide');
  let index = 0;

  //Função responsavel por mostrar o proximo slide no carroussel
  function showSlide() {  
    //Remove a classe active do slide atual para oculta-lo
  slides[index].classList.remove('active');

  //Atualiza o indice para o proximo slide quando chega ao final volta para o inicio
  index = (index + 1) % slides.length;

  //Adiciona a classe active ao proximo slide para exibi-lo
  slides[index].classList.add('active');
  }

  //Se houver mais de um slide, muda automaticamente a cada 5 segundos
  if (slides.length > 1) setInterval(showSlide, 4000);
});

//Função que faz a pagina rolar suavemente até a seção desejada
function scrollToSection(id) {
  //Busca o elemento da seção pelo ID pelo parametro
  const section = document.getElementById(id);

  if(section) section.scrollIntoView({ behavior: 'smooth' });
  //Se o elemento existir, rola suavemente até ele
}