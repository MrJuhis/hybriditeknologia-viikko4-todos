import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

type Props = {
    onAdd: (text: string) => void;
};

export default function TodoInput({ onAdd }: Props) {
    const [text, setText] = useState('');

    const add = () => {
        if (text.trim() === '') return;
        onAdd(text);
        setText('');
    };

    return (
        <View style={styles.row}>
            <TextInput
                style={styles.input}
                placeholder="Enter task"
                value={text}
                onChangeText={setText}
            />
            <Button title="Save" onPress={add} />
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    input: {
        flex: 1,
        borderBottomWidth: 1,
        marginRight: 10,
    },
});
