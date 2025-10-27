import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Alert, StyleSheet } from 'react-native';

export default function TarefasList({ ativo }: any) {
    const [tarefas, setTarefas] = useState<any[]>([]);

    const buscarTarefas = async () => {
        try {
            console.log('Buscando tarefas...');
            const resposta = await fetch('https://jsonplaceholder.typicode.com/todos');
            const dados = await resposta.json();

            const pendentes = dados.filter((t: any) => !t.completed);

            if (tarefas.length > 0 && pendentes.length > tarefas.length) {
                Alert.alert('Nova tarefa disponível!');
            }

            setTarefas(pendentes);

            console.log(' Lista atualizada em:', new Date().toLocaleTimeString());
        } catch (erro) {
            console.log(' Erro ao buscar tarefas:', erro);
        }
    };

    useEffect(() => {
        buscarTarefas();

        let intervalo: any;
        if (ativo) {
            intervalo = setInterval(() => {
                buscarTarefas();
            }, 10000);
        }

        return () => {
            if (intervalo) {
                clearInterval(intervalo);
                console.log('Atualização pausada!');
            }
        };
    }, [ativo]);

    const renderItem = ({ item }: any) => (
        <View style={styles.item}>
            <Text style={styles.texto}>👤 {item.title}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>📋 Tarefas Pendentes</Text>

            <FlatList
                data={tarefas}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ListEmptyComponent={
                    <Text style={styles.vazio}>Nenhuma tarefa pendente</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    padding: 20,
    marginTop: 20,
    backgroundColor: '#F7F9FC',
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 15,
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  texto: {
    fontSize: 18,
    color: '#34495E',
  },
  vazio: {
    fontSize: 18,
    color: '#95A5A6',
    marginTop: 30,
    textAlign: 'center',
  },
});
