import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export default function Details() {
    return (
        <View style={style.container}>
            <Text style={style.container}>Details Screen</Text>
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        color: "white",
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});