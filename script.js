const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('search');


const fotos = [
  { src: 'https://tipsparatuviaje.com/wp-content/uploads/2019/07/playa-de-colombia.jpg', fecha: '1 Oct 2025', vistas: 9600, nombre: 'Playa hermosa' },
   { src: 'https://content-viajes.nationalgeographic.com.es/medio/2013/07/19/es08463_1334x2000.jpg', fecha: '1 Oct 2025', vistas: 19900, nombre: 'playa para viajar y divertirce' },
  { src: 'https://regionesnaturalescolombia.com/wp-content/uploads/2023/02/Nevados-de-la-region-pacifica.jpg', fecha: '2 Oct 2025', vistas: 12100, nombre: 'Montañas nevadas' },
  { src: 'https://aventurecolombia.com/wp-content/uploads/2019/09/providencia-caribbean-island-colombia-Colombie-mer-Paysage-plage-Providencia%C2%A9MathieuPerrotBorhinger-USO-LIBRE-8-14.jpg', fecha: '2 Oct 2025', vistas: 8900, nombre: 'las playas mas bonitas de colombias' },
  { src: 'https://ucarecdn.com/b16a8e79-29f2-4f98-a3b6-b4b1f16092a6/-/preview/', fecha: '3 Oct 2025', vistas: 11200, nombre: 'Ciudad al atardecer' },
  { src: 'https://ucarecdn.com/dce5c8d8-12da-4031-9f49-5d6256d3fce8/-/preview/', fecha: '3 Oct 2025', vistas: 8813, nombre: 'las celvas mas bonitas del mundo' },
  { src: 'https://www.clarin.com/2024/02/26/Bye4vdgQN_2000x1500__1.jpg', fecha: '4 Oct 2025', vistas: 8900, nombre: 'las celvas mas bonitas del mundo' },
  { src: 'https://cdn.autobild.es/sites/navi.axelspringer.es/public/media/image/2016/03/521755-selva-amazonica-extensa-planeta.jpg?tf=3840x', fecha: '4 Oct 2025', vistas: 8900, nombre: 'las celvas mas bonitas del mundo' },
  { src: 'https://media.istockphoto.com/id/680162130/es/foto/p%C3%BArpura-puesta-de-sol-sobre-la-selva-por-leticia-en-colombia.jpg?s=612x612&w=0&k=20&c=7Qp3ncftbQO3b_H9WBmDNR1Mmf8MlgncKxNsyKv9BCI=', fecha: '4 Oct 2025', vistas: 8900, nombre: 'las celvas mas bonitas del mundo' },
];

function mostrarFotos(lista) {
  gallery.innerHTML = '';
  lista.forEach(foto => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${foto.src}" alt="${foto.nombre}">
      <div class="info">
        <span>${foto.fecha}</span>
        <span>${foto.vistas.toLocaleString()} vistas</span>
      </div>
    `;
    gallery.appendChild(card);
  });
}


document.getElementById('btnBuscar').addEventListener('click', () => {
  const query = searchInput.value.toLowerCase();
  const filtradas = fotos.filter(f =>
    f.nombre.toLowerCase().includes(query)
  );
  mostrarFotos(filtradas);
});

mostrarFotos(fotos);
