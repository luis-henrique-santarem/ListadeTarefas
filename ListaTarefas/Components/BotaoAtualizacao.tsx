import React from 'react';
import { Button, View, StyleSheet } from 'react-native';

type Props = {
  ativo: boolean;
  setAtivo: (ativo: boolean) => void;
};

export default function BotaoAtualizacao({ ativo, setAtivo }: Props) {
  return (
    <View style={styles.container}>
      <Button
        title={ativo ? 'Pausar Atualização' : 'Retomar Atualização'}
        onPress={() => setAtivo(!ativo)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    alignItems: 'center',
  },
  botao: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.15,
  },
  texto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

