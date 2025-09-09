
const datosComunes = {
  frase:'',
  imagenes:{
    imgHeader:'',
    imgBanner1:'',
    imgBanner2:'',
    imgBanner3:'',
    imgBanner4:'',
    imgFondo1:'',
    imgFondo2:'',
  },
  fechaDia:'18',
  fechaMes:'Octubre',
  fechaYear:'2025',
  religiosa:{
    hora:'10',
    minutos:'00',
    lugar:'Capilla de San Gerardo María Mayela',
    direccion:'Abasolo, 56',
    direccionCol:'Centro',
    direccionCd:'Iguala de la independencia, Gro.',
    ubicacion:'https://maps.app.goo.gl/uD3MnRiPXFR6LvoU6',

  },
  recepcion:{
    hora:'11',
    minutos:'00',
    lugar:'Rinconada, Hotel Boutique',
    direccion:'General Baltazar R. Leyva Mancilla, 19',
    direccionCol:'Centro',
    direccionCd:'Iguala de la independencia, Gro.',
    ubicacion:'https://maps.app.goo.gl/pUewa15t1wJNXwyR6'
  },
  detalles: [
    {
      titulo: 'Mesas de regalos',
      contenido: [
        { tipo: 'link', texto: 'Liverpool - 51749278', url: 'https://mesaderegalos.liverpool.com.mx/milistaderegalos/51749278' },
        { tipo: 'link', texto: 'Amazon', url: 'https://www.amazon.com.mx/registries/gl/guest-view/1NP4KTXJOUSXL?ref_=cm_sw_r_apin_ggr-subnav-share_DRPY5ANXMC54T7TBV7M7&language=en-US https://www.amazon.com.mx/registries/gl/guest-view/1NP4KTXJOUSXL?ref_=cm_sw_r_apin_ggr-subnav-share_DRPY5ANXMC54T7TBV7M7&language=en-US' }
      ]
    },
    
  ],
  timeLine:{
    settings:{
      bgColor:'#fff',
      color:'#000',
      lineColor:'#000',
    },
    protocol:[
      {
        id:1,
        time:' 10:00 Hrs.', 
        name:'Ceremonia Religiosa',
        icon:'iglesia',
      },

      {
        id:2,
        time:'11:00 Hrs.',
        name:'Recepción',
        icon:'recepcion',
      },
      {
        id:3,
        time:'11:15 Hrs.',
        name:'Almuerzo',
        icon:'comida'
      },
      {
        id:4,
        time:'12:30 Hrs.',
        name:'Bolo',
        icon:'cruz'
      },
      
      {
        id:5,
        time:'13:00 Hrs.',
        name:'Pastel',
        icon:'pastel',
      },
      {
        id:6,
        time:'13:30 Hrs.',
        name:'Todos a Bailar',
        icon:'musica',
      },
    ]
  },
  hoteles:[ //PENDIENTE
    {
      nombre:'',
      direccion:'',
      direccion_colonia:'',
      telefono:'',
      ubicacion:''
    },
    {
      nombre:'',
      direccion:'',
      direccion_colonia:'',
      telefono:'',
      ubicacion:''
    },
    {
      nombre:'',
      direccion:'',
      direccion_colonia:'',
      telefono:'',
      ubicacion:''
    },

  ]

}

const tipoevento={
  type:'boda',
  boda:{
    nombreNovia:'Mariana',
    nombreNovio:'Juan Pablo',
    padresNovia:{
      papa:'José Aurelio Durán Ramírez',
      mama:'Sonia Alarcón Rodríguez'
    },
    padresNovio:{
      papa:'Juan Salgado Salgado',
      mama:'Maria Luisa Muñoz Castillo',
    },
    padrinos:{
      padrino:'',
      madrina:'',
    },
    confirmacion:{
      novio:'7331270875',
      novia:'7331141835'
    },
  },
  
  bautizo:{
    type:'bautizo',
    nombre:'Lucca',
    padres:{
      papa:'Alexis Ignacio Arias López',
      mama:'Paola Camacho de Arias'
    },
    padrinos:{
      padrino:'Ulises Pérez Calvo',
      madrina:'Verónica Patricia Juárez de Pérez'
    },
    confirmacion:'7775636801'
  },
  
  XV:{
    type:'xv',
    nombre:'',
    padres:{
      papa:'',
      mama:''
    },
    padrinos:{
      padrino:'',
      madrina:''
    },
    confirmacion:'' //PENDIENTWE
  }
}

const getData = (type)=>{
  return {...datosComunes, ...tipoevento[type]}
}

export default getData

