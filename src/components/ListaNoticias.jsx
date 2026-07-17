import React, { useState, useEffect } from 'react';
import TarjetaNoticia from './TarjetaNoticia';

function ListaNoticias() {
  const [noticias, setNoticias] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json()) // Convertimos la respuesta cruda a formato JSON accesible
      .then(data => {
        // Limitamos los resultados a los primeros 12 posts por motivos de UX
        setNoticias(data.slice(0, 12)); 
      })
      .catch(error => console.error('Error fetching:', error)); // Capturamos errores por si la API falla
  }, []); // El arreglo vacío [] asegura que solo se ejecute una vez

  return (
    <div className="contenedor-lista">
      <h2>Últimas Noticias</h2>
      
      <div className="grid-noticias">
        {noticias.map(noticia => (
          <TarjetaNoticia key={noticia.id} info={noticia} />
        ))}
      </div>
    </div>
  );
}

export default ListaNoticias;
