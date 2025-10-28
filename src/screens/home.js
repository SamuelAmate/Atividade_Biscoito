import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';

export default function Home({ navigation }) {
  const [img, setImg] = useState(require('../assets/biscoitoFechado.png'));
  const [textoFrase, setTextoFrase] = useState('Abra o biscoito para descobrir a frase!');

  let frases = [
    'A sorte está ao seu lado hoje!',
    'Grandes oportunidades estão a caminho.',
    'Acredite em si mesmo e tudo será possível.',
    'Um novo começo está prestes a acontecer.',
    'A felicidade está nas pequenas coisas.',
    'O sucesso é a soma de pequenos esforços repetidos diariamente.',
    'Confie no processo e aproveite a jornada.',
    'A paciência é a chave para grandes conquistas.',
    'A vida é uma aventura, aproveite cada momento.',
    'Seja a mudança que você quer ver no mundo.',
    'O universo está conspirando a seu favor.',
    'Cada dia é uma nova chance para recomeçar.',
    'Acredite nos seus sonhos e eles se tornarão realidade.',
    'A gratidão transforma o que temos em suficiente.',
    'Você é mais forte do que imagina.',
    'A vida recompensa aqueles que persistem.',
    'O amor é a resposta para todas as perguntas.',
    'A simplicidade é o último grau de sofisticação.',
    'O futuro pertence àqueles que acreditam na beleza de seus sonhos.',
    'A coragem é a resistência ao medo, não a ausência dele.'
  ];

  function quebrarBiscoito() {
    let numeroAleatorio = Math.floor(Math.random() * frases.length);
    setTextoFrase(frases[numeroAleatorio]);
    setImg(require('../assets/biscoitoAberto.png'));
  }

  function reiniciarBiscoito() {
    if (textoFrase === 'Abra o biscoito para descobrir a frase!') {
      alert('O biscoito já está fechado!');
      return;
    } else {
      setTextoFrase('Abra o biscoito para descobrir a frase!');
      setImg(require('../assets/biscoitoFechado.png'));
    }
  }

  return (
    <ImageBackground
      source={require('../assets/dragao.png')}
      style={estilos.bg}
      imageStyle={estilos.dragaoImagem} 
    >
      <View style={estilos.overlay} />
      <View style={estilos.container}>
        <Image source={img} style={estilos.img} />
        <Text style={estilos.textoFrase}>{textoFrase}</Text>

        <TouchableOpacity style={estilos.botao1} onPress={quebrarBiscoito}>
          <Text style={estilos.btnTexto}>Abrir Biscoito</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={estilos.botao2} onPress={reiniciarBiscoito}>
          <Text style={estilos.btnTexto}>Reiniciar</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[estilos.botao1, { backgroundColor: '#5A0E17' }]}
          onPress={() => navigation.navigate('Integrantes')}
        >
          <Text style={estilos.btnTexto}>👥 Integrantes</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  bg: {
    flex: 1,
  },
  dragaoImagem: {
    resizeMode: 'contain', 
    position: 'absolute',
    width: 400, 
    height: 400,
    top: '25%',
    left: '50%',
    transform: [{ translateX: -200 }], 
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.8)', 
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  img: {
    width: 260,
    height: 260,
    marginBottom: 20,
  },
  textoFrase: {
    fontSize: 20,
    color: '#F5E6CC',
    marginVertical: 30,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 28,
    textShadowColor: '#9B111E',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  botao1: {
    width: 220,
    height: 50,
    backgroundColor: '#A51222',
    borderRadius: 30,
    marginVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: '#FFD700',
    elevation: 5,
  },
  botao2: {
    width: 220,
    height: 50,
    backgroundColor: '#3B1C0A',
    borderRadius: 30,
    marginVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#C48F65',
  },
  btnTexto: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
});
