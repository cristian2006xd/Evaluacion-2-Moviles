import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

interface Props { 
    textButton: string;
    handeLogin: () => void;
}

export const ButtonComponent = ({ textButton, handeLogin }: Props) => {
    return (
        <TouchableOpacity style={styles.button}
        onPress={handeLogin}>
            <Text style={styles.buttonText}>{textButton}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 20
    },
    buttonText: {
        backgroundColor: '#09c9a9ff',
        paddingVertical: 12,
        paddingHorizontal: 120,
        borderRadius: 20,
        marginTop: 20,
        fontSize: 20,
        fontWeight: 'bold'
    }
})
