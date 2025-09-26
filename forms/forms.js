export function form() {
  const info = document.querySelector("#info");

  // pode substituir o append
  function html(){
    const htmlInfo = info.getHTML()
    const div = document.querySelector('#frase')

    div.innerHTML = htmlInfo
    console.log(htmlInfo);
  }
  html()
}
