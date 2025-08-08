import { CommonActions, useNavigation } from '@react-navigation/native'
import React from 'react'
import { StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { styles } from '../theme/appTheme'
import { BodyComponent } from '../components/BodyComponent'
import { ButtonComponent } from '../components/ButtonComponent'
import { Screen2 } from './Screen2';
import { Screen3 } from './Screen3'
import { Screen4 } from './Screen4'
import { Screen5 } from './Screen5';

export const Screen1 = () => {

    const navigation = useNavigation();

    return (
        <View>
            <StatusBar/>
            <BodyComponent>
                <Text style={styles.titleWelcome}>¡Bienvenido!</Text>
                <ButtonComponent textButton='Imagen 1' handeLogin={() => {}} />
                <TouchableOpacity
                    onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Screen2' }))}>
                </TouchableOpacity>
                <ButtonComponent textButton='Imagen 2' handeLogin={() => {Screen3}} />
                <TouchableOpacity
                    onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Screen3' }))}>
                </TouchableOpacity>
                <ButtonComponent textButton='>=' handeLogin={() => {Screen4}} />
                <TouchableOpacity
                    onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Screen4' }))}>
                </TouchableOpacity>
                <ButtonComponent textButton='<=' handeLogin={() => {Screen5}} />
                <TouchableOpacity
                    onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Screen5' }))}>
                </TouchableOpacity>
            </BodyComponent>
        </View>
    )
}
