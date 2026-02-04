import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
    text: string;
    done: boolean;
    onPress: () => void;
};

export default function TodoItem({ text, done, onPress }: Props) {
    return (
        <TouchableOpacity onPress={onPress}>
            <Text style={[styles.text, done && styles.done]}>
                {text}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    text: {
        fontSize: 18,
        padding: 10,
    },
    done: {
        textDecorationLine: 'line-through',
        color: 'gray',
    },
});
