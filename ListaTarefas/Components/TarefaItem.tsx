import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  title: string;
};

export default function TarefaItem({ title }: Props) {
  return (
    <View style={styles.item}>
      <Text style={styles.texto}>{title}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  item: { 
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
 },
  texto: {
    fontSize: 18
 },
});
