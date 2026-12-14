import AntDesign from '@expo/vector-icons/AntDesign';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import { Animated, Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { cores } from '../constants/theme';
import { Acao, MolduraFotoProps, Participante } from './type'; // Importa o tipo Participante do arquivo type.ts
// Lista da equipe: para adicionar alguém, copie um bloco { ... } e cole abaixo
const participantes: Participante[] = [
  {
    nome: 'Fernanda Cavicchioli Zola',
    funcao: 'Coordenadora',
    tempoDeAtuacao: '',
    atividades: '',
  },
  {
    nome: 'Daiane Chiroli',
    funcao: 'Vice Coordenadora',
    tempoDeAtuacao: '',
    atividades: '',
  },
  {
    nome: 'Arieli Leandro Gutierres',
    funcao: 'Desenvolvimento web',
    tempoDeAtuacao: 'Desde 2026',
    atividades: 'Desenvolvimento de sites e aplicativos',
  },  
];

const acoes: Acao[] = [
  {
    titulo: 'Atendimento técnico individual',
    descricao: 'Texto sobre o apoio técnico oferecido às empreendedoras, como ele funciona e o que já foi feito.',
  },
];

// Nomes das seções. A "chave" liga cada botão do menu à sua seção na página
type ChaveSecao = 'inicio' | 'acoes' | 'equipe' | 'contato';

const itensMenu: { chave: ChaveSecao; rotulo: string }[] = [
  { chave: 'inicio', rotulo: 'Sobre' },
  { chave: 'acoes', rotulo: 'Ações' },
  { chave: 'equipe', rotulo: 'Equipe' },
  { chave: 'contato', rotulo: 'Contato' },
];


function MolduraFoto({ foto, texto, largura, altura, redonda, cor }: MolduraFotoProps) {
  const estiloBase = {
    width: largura,
    height: altura,
    borderRadius: redonda ? largura / 2 : 24,
    backgroundColor: cor ?? cores.rosaClaro,
  };

  if (foto) {
    return <Image source={foto} style={[estiloBase, { resizeMode: 'cover' }]} />;
  }
  return (
    <View style={[estiloBase, estilos.molduraVazia]}>
      <Text style={estilos.textoMolduraVazia}>{texto}</Text>
    </View>
  );
}

// Função da tela principal
export default function TelaInicial() {
  // Tamanho da janela: usado para deixar cada seção do tamanho de uma "tela"
  // e para adaptar o layout entre computador (largo) e celular (estreito)
  const { width: larguraTela, height: alturaTela } = useWindowDimensions();
  const telaLarga = larguraTela >= 800;

  // Referência do ScrollView, para podermos rolar a página por código
  const referenciaRolagem = useRef<ScrollView>(null);

  // Guarda a posição vertical (y) de cada seção, preenchida em "aoMedirSecao"
  const posicoesSecoes = useRef<Partial<Record<ChaveSecao, number>>>({});

  // Estado do carrossel da equipe: qual participante está aparecendo
  const [indiceParticipante, setIndiceParticipante] = useState(0);

  // Animação de entrada do conteúdo da seção inicial (aparece subindo suavemente)
  const opacidadeInicio = useRef(new Animated.Value(0)).current;
  const deslocamentoInicio = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacidadeInicio, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(deslocamentoInicio, { toValue: 0, duration: 900, useNativeDriver: true }),
    ]).start();
  }, []);

  // Salva a posição de uma seção quando ela é desenhada na tela
  function aoMedirSecao(chave: ChaveSecao, y: number) {
    posicoesSecoes.current[chave] = y;
  }

  // Rola suavemente até a seção clicada no menu
  function rolarParaSecao(chave: ChaveSecao) {
    const y = posicoesSecoes.current[chave] ?? 0;
    referenciaRolagem.current?.scrollTo({ y, animated: true });
  }

  // Carrossel: vai para o próximo participante (volta ao primeiro depois do último)
  function proximoParticipante() {
    setIndiceParticipante((atual) => (atual + 1) % participantes.length);
  }

  // Carrossel: vai para o participante anterior (do primeiro vai para o último)
  function participanteAnterior() {
    setIndiceParticipante((atual) => (atual - 1 + participantes.length) % participantes.length);
  }

  // Estado do carrossel das ações: qual ação está aparecendo
  const [indiceAcao, setIndiceAcao] = useState(0);

  function proximaAcao() {
    setIndiceAcao((atual) => (atual + 1) % acoes.length);
  }

  function acaoAnterior() {
    setIndiceAcao((atual) => (atual - 1 + acoes.length) % acoes.length);
  }

const acaoAtual = acoes[indiceAcao];

  const participanteAtual = participantes[indiceParticipante];

  // Abre links externos (e-mail, Instagram, WhatsApp)
  function abrirLink(endereco: string) {
    Linking.openURL(endereco);
  }

  return (
    <View style={estilos.containerPrincipal}>
      {/*Barra de Navegação*/}
      <View style={estilos.areaBarraNavegacao} pointerEvents="box-none">
        <View style={estilos.barraNavegacao}>
          <TouchableOpacity style={estilos.logo} onPress={() => rolarParaSecao('inicio')}>
            <Image source={require('../../assets/images/logo_empreende.png')} style={estilos.logo_imagem} resizeMode="contain"/>
            {telaLarga && <Text style={estilos.textoLogo}>Empreende + Mulher</Text>}
          </TouchableOpacity>

          {/* Links do menu, gerados a partir da lista "itensMenu" */}
          <View style={estilos.linksMenu}>
            {itensMenu.map((item) => (
              <TouchableOpacity key={item.chave} onPress={() => rolarParaSecao(item.chave)}>
                <Text style={estilos.textoLinkMenu}>{item.rotulo}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <ScrollView ref={referenciaRolagem} showsVerticalScrollIndicator={false}>

        {/*Sobre o projeto*/}

        <LinearGradient
          colors={[cores.roxoEscuro, cores.rosaEscuro, cores.rosaMedio]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[estilos.secao, { minHeight: alturaTela }]}
          onLayout={(e) => aoMedirSecao('inicio', e.nativeEvent.layout.y)}
        >

          <Animated.View
            style={[
              estilos.conteudoDividido,
              { flexDirection: telaLarga ? 'row' : 'column' },
              { opacity: opacidadeInicio, transform: [{ translateY: deslocamentoInicio }] },
            ]}
          >
            {/* Metade da tela: texto sobre o projeto */}
            <View style={estilos.metade}>
              <Text style={estilos.etiquetaInicio}>Projeto de extensão</Text>
              <Text style={[estilos.tituloGrande, { fontSize: telaLarga ? 56 : 38 }]}>
                Empreende + Mulher
              </Text>
              <Text style={estilos.subtituloInicio}>
                Apoio técnico para o fortalecimento de mulheres empreendedoras.
              </Text>
              <Text style={estilos.textoInicio}>
                {/* TROQUE pelo texto oficial do projeto */}
                Aqui vai a descrição do projeto: quem somos, qual é o nosso objetivo, quem
                atendemos e como nossas ações ajudam mulheres a tirar seus negócios do papel e
                a fazê-los crescer.
              </Text>
              <TouchableOpacity style={estilos.botaoPrincipal} onPress={() => rolarParaSecao('acoes')}>
                <Text style={estilos.textoBotaoPrincipal}>Conheça nossas ações</Text>
              </TouchableOpacity>
            </View>

            {/* Outra metade: fotos de mulheres empreendedoras*/}
            <View style={[estilos.metade, estilos.areaFotosInicio]}>
              
            </View>
          </Animated.View>
        </LinearGradient>

        {/* Ações do projeto*/}
        <View
          style={[
            estilos.secao,
            estilos.secaoCentralizada,
            { minHeight: alturaTela, backgroundColor: cores.rosaMuitoClaro },
          ]}
          onLayout={(e) => aoMedirSecao('acoes', e.nativeEvent.layout.y)}
        >
          <Text style={[estilos.tituloSecao, { color: cores.roxoEscuro }]}>O que já fizemos</Text>
          <Text style={[estilos.subtituloSecao, { color: cores.preto }]}>
            Oficinas, atendimentos e encontros realizados até agora.
          </Text>

          <View style={estilos.carrossel}>
            {/* Seta esquerda */}
            <TouchableOpacity style={estilos.botaoSeta} onPress={acaoAnterior}>
              <AntDesign name="left" color="#FFF" size={24} />
            </TouchableOpacity>

            {/* Conteúdo da ação atual: foto + texto */}
            <View style={[estilos.conteudoAcao, { flexDirection: telaLarga ? 'row' : 'column' }]}>
              <MolduraFoto
                foto={acaoAtual.foto}
                texto="Colocar aqui imagem da ação"
                largura={telaLarga ? 340 : Math.min(larguraTela - 180, 340)}
                altura={telaLarga ? 240 : 200}
              />
              <View style={estilos.textoAcaoCarrossel}>
                <Text style={estilos.tituloAcao}>{acaoAtual.titulo}</Text>
                <Text style={estilos.descricaoAcao}>{acaoAtual.descricao}</Text>
              </View>
            </View>

            {/* Seta direita */}
            <TouchableOpacity style={estilos.botaoSeta} onPress={proximaAcao}>
              <AntDesign name="right" color="#FFF" size={24} />
            </TouchableOpacity>
          </View>

          {/* Bolinhas abaixo: uma por ação */}
          <View style={estilos.linhaBolinhas}>
            {acoes.map((acao, i) => (
              <TouchableOpacity
                key={acao.titulo}
                onPress={() => setIndiceAcao(i)}
                hitSlop={{ top: 10, bottom: 10, left: 6, right: 6 }}
                style={[estilos.bolinha, i === indiceAcao && estilos.bolinhaAtiva]}
              />
            ))}
          </View>
        </View>

        {/*Equipe*/}
        <View
          style={[estilos.secao, estilos.secaoCentralizada, { minHeight: alturaTela, backgroundColor: cores.rosaClaro }]}
          onLayout={(e) => aoMedirSecao('equipe', e.nativeEvent.layout.y)}
        >
          <Text style={[estilos.tituloSecao, { color: cores.roxoEscuro }]}>Nossa equipe</Text>

          <View style={estilos.carrossel}>
            {/* Seta esquerda */}
            <TouchableOpacity style={estilos.botaoSeta} onPress={participanteAnterior}>
              <AntDesign name="left" color="#FFF" size={24} />
            </TouchableOpacity>

            {/* Conteúdo do participante atual: retângulo em pé (foto) + texto */}
            <View style={[estilos.conteudoParticipante, { flexDirection: telaLarga ? 'row' : 'column' }]}>
              <MolduraFoto
                foto={participanteAtual.foto}
                texto="Foto do participante"
                largura={telaLarga ? 280 : 200}
                altura={telaLarga ? 400 : 280}
                cor={cores.rosaMedio}
              />
              <View style={estilos.textoParticipante}>
                <Text style={estilos.nomeParticipante}>{participanteAtual.nome}</Text>
                <Text style={estilos.funcaoParticipante}>{participanteAtual.funcao}</Text>
                <Text style={estilos.tempoParticipante}>{participanteAtual.tempoDeAtuacao}</Text>
                <Text style={estilos.atividadesParticipante}>{participanteAtual.atividades}</Text>
              </View>
            </View>

            {/* Seta direita */}
            <TouchableOpacity style={estilos.botaoSeta} onPress={proximoParticipante}>
              <AntDesign name="right" color="#FFF" size={24} />
            </TouchableOpacity>
          </View>

          {/* Bolinhas abaixo: uma por participante; a ativa fica escura e maior */}
          <View style={estilos.linhaBolinhas}>
            {participantes.map((participante, i) => (
              <TouchableOpacity
                key={participante.nome}
                onPress={() => setIndiceParticipante(i)}
                hitSlop={{ top: 10, bottom: 10, left: 6, right: 6 }}
                style={[estilos.bolinha, i === indiceParticipante && estilos.bolinhaAtiva]}
              />
            ))}
          </View>
        </View>

        {/*Contato*/}
        <View
          style={[estilos.secao, estilos.secaoCentralizada, { backgroundColor: cores.roxoEscuro, minHeight: alturaTela * 0.7 }]}
          onLayout={(e) => aoMedirSecao('contato', e.nativeEvent.layout.y)}
        >
          <Text style={[estilos.tituloSecao, { color: cores.branco }]}>Fale com a gente</Text>
          <Text style={[estilos.subtituloSecao, { color: cores.rosaClaro, textAlign: 'center' }]}>
            Quer participar, indicar uma empreendedora ou conhecer melhor o projeto?
          </Text>

          {/* Botões de contato: troque os endereços pelos reais */}
          <View style={estilos.linhaContatos}>
            <TouchableOpacity style={estilos.botaoPrincipal} onPress={() => abrirLink('')}>
              <Text style={estilos.textoBotaoPrincipal}>E-mail</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilos.botaoContorno} onPress={() => abrirLink('')}>
              <Text style={estilos.textoBotaoContorno}>Instagram</Text>
            </TouchableOpacity>
            <TouchableOpacity style={estilos.botaoContorno} onPress={() => abrirLink('')}>
              <Text style={estilos.textoBotaoContorno}>WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </View>
        

        {/*Footer*/}
        <View style={estilos.rodape}>
          <Text style={estilos.textoRodape}>Empreende + Mulher · Projeto de extensão</Text>
          <Text style={estilos.textoRodape}>© 2026 — Todos os direitos reservados</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    backgroundColor: cores.branco,
  },

  areaBarraNavegacao: {
    position: 'absolute',
    top: 16,
    left: 0,
    right: 0,
    zIndex: 10,
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  barraNavegacao: {
    width: '100%',
    height: 60,
    maxWidth: 1100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: cores.branco,
    borderRadius: 40,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },

  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    //gap: 10,
  },

  logo_imagem: {
    width: 120,
    height: 60,
    marginRight: 6,
  },

  textoLogo: {
    fontSize: 18,
    fontWeight: '700',
    color: cores.roxoEscuro,
  },

  linksMenu: {
    flexDirection: 'row',
    paddingRight: 15,
    gap: 20,
  },

  // mudar a fonte do menu aqui (fontFamily)
  textoLinkMenu: {
    fontSize: 15,
    fontWeight: '600',
    color: cores.preto,
  },

  // ----- Seções (estilo comum) -----
  secao: {
    paddingTop: 120, // espaço para a barra de navegação não cobrir o conteúdo
    paddingBottom: 60,
    paddingHorizontal: 24,
    overflow: 'hidden',
  },

  secaoCentralizada: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  tituloSecao: {
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },

  subtituloSecao: {
    fontSize: 17,
    textAlign: 'center',
    marginBottom: 40,
    maxWidth: 600,
    alignSelf: 'center',
  },


  circuloFundo: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },

  conteudoDividido: {
    flex: 1,
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
    alignItems: 'center',
    gap: 40,
  },

  metade: {
    flex: 1,
    width: '100%',
  },

  areaFotosInicio: {
    minHeight: 460, // altura da área onde as fotos redondas ficam sobrepostas
  },

  etiquetaInicio: {
    alignSelf: 'flex-start',
    color: cores.branco,
    borderWidth: 1,
    borderColor: cores.branco,
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 14,
    marginBottom: 20,
    fontSize: 14,
  },

  tituloGrande: {
    color: cores.branco,
    fontWeight: '800',
    marginBottom: 12,
  },

  subtituloInicio: {
    color: cores.rosaClaro,
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 16,
  },

  textoInicio: {
    color: cores.branco,
    fontSize: 17,
    lineHeight: 26,
    maxWidth: 520,
    marginBottom: 28,
  },

  // ----- Botões -----
  botaoPrincipal: {
    alignSelf: 'flex-start',
    backgroundColor: cores.branco,
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 28,
  },

  textoBotaoPrincipal: {
    color: cores.rosaEscuro,
    fontWeight: '700',
    fontSize: 16,
  },

  botaoContorno: {
    borderWidth: 1.5,
    borderColor: cores.branco,
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 28,
  },

  textoBotaoContorno: {
    color: cores.branco,
    fontWeight: '700',
    fontSize: 16,
  },

  // ----- Moldura de foto vazia -----
  molduraVazia: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },

  textoMolduraVazia: {
    color: cores.roxoEscuro,
    textAlign: 'center',
    fontWeight: '600',
    opacity: 0.7,
  },

  // ----- Seção 2 -----
  linhaAcao: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    alignItems: 'center',
    gap: 32,
    marginBottom: 40,
  },

  textoAcao: {
    flex: 1,
  },

  tituloAcao: {
    fontSize: 22,
    fontWeight: '700',
    color: cores.rosaEscuro,
    marginBottom: 8,
  },

  descricaoAcao: {
    fontSize: 16,
    lineHeight: 24,
    color: cores.preto,
  },

  // ----- Seção 3 (carrossel) -----
  carrossel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    width: '100%',
    maxWidth: 1000,
    marginTop: 24,
  },

  botaoSeta: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: cores.roxoEscuro,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoSeta: {
    color: cores.branco,
    fontSize: 30,
    lineHeight: 34,
  },

  conteudoParticipante: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
  },

  textoParticipante: {
    flex: 1,
    maxWidth: 420,
  },

  nomeParticipante: {
    fontSize: 26,
    fontWeight: '800',
    color: cores.roxoEscuro,
  },

  funcaoParticipante: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.rosaEscuro,
    marginTop: 4,
  },

  tempoParticipante: {
    fontSize: 14,
    color: cores.preto,
    marginTop: 2,
    marginBottom: 14,
  },

  atividadesParticipante: {
    fontSize: 16,
    lineHeight: 24,
    color: cores.preto,
  },

  linhaBolinhas: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 32,
  },

  bolinha: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: cores.rosaMedio,
    opacity: 0.5,
  },

  bolinhaAtiva: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: cores.roxoEscuro,
    opacity: 1,
  },

  linhaContatos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 14,
  },

  rodape: {
    backgroundColor: cores.preto,
    paddingVertical: 28,
    alignItems: 'center',
    gap: 4,
  },

  textoRodape: {
    color: cores.rosaClaro,
    fontSize: 14,
  },

  conteudoAcao: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
  },

  textoAcaoCarrossel: {
    flex: 1,
    maxWidth: 420,
  },

});
