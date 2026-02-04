import React from 'react';
import {Appbar} from 'react-native-paper';
import { StackHeaderProps } from '@react-navigation/stack';
import {StyleSheet} from "react-native";

export default function AppBar({ navigation, back, route }: StackHeaderProps) {
    return (
        <Appbar.Header>
            <Appbar.Content title={route.name} />
            {back ? (
                <Appbar.BackAction onPress={navigation.goBack} />
            ) : (
                <Appbar.Action
                    icon="arrow-right"
                    onPress={() => navigation.navigate('Details')}
                />
            )}
        </Appbar.Header>
    );
}

const style = StyleSheet.create({
    bar: {
        backgroundColor: "black",
        color: "white",
    },
});
