import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';

type Task = {
    id: string;
    text: string;
    done: boolean;
};

export default function Home() {
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        loadTasks();
    }, []);

    useEffect(() => {
        AsyncStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const loadTasks = async () => {
        const data = await AsyncStorage.getItem('tasks');
        if (data) {
            setTasks(JSON.parse(data));
        }
    };

    const addTask = (text: string) => {
        setTasks([
            ...tasks,
            { id: Date.now().toString(), text, done: false },
        ]);
    };

    const toggleTask = (id: string) => {
        setTasks(
            tasks.map(task =>
                task.id === id
                    ? { ...task, done: !task.done }
                    : task
            )
        );
    };

    return (
        <View style={styles.container}>
            <TodoInput onAdd={addTask} />

            {tasks.map(task => (
                <TodoItem
                    key={task.id}
                    text={task.text}
                    done={task.done}
                    onPress={() => toggleTask(task.id)}
                />
            ))}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        textAlign: 'center',
        marginBottom: 20,
    },
});
