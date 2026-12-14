// Tipo que descreve como é cada participante da equipe
import type { ImageSourcePropType } from 'react-native';

export type Participante = {
  nome: string;
  funcao: string; // "Coordenadora", "Participante"...
  tempoDeAtuacao: string;
  atividades: string;
  foto?: ImageSourcePropType; // opcional. Ex.: require('../assets/fotos/maria.jpg')
};

// Ações do projeto (seção 2). Troque o texto "foto" pela imagem real quando tiver
export type Acao = {
  titulo: string;
  descricao: string;
  foto?: ImageSourcePropType;
};

export type MolduraFotoProps = {
  foto?: ImageSourcePropType;
  texto: string;
  largura: number;
  altura: number;
  redonda?: boolean;
  cor?: string;
};