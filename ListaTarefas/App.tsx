import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import BotaoAtualizacao from './Components/BotaoAtualizacao';
import TarefasList from './Components/TarefasList';

export default function App() {
  const [ativo, setAtivo] = useState(true);

  return (
    <View style={styles.container}>
      <BotaoAtualizacao ativo={ativo} setAtivo={setAtivo} />
      <TarefasList ativo={ativo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECEFF1',
    paddingHorizontal: 15,
    paddingTop: 50,
  },
});
