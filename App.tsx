import React, { useState } from 'react'
import { View, Text, TextInput, Button } from 'react-native'
import { StyleSheet } from 'react-native'

function App() {

  const [isHide, setIsHide] = useState(true)

  const passwordHideHandler = () => {
    setIsHide(!isHide)
  }

  return (
    <>
      <View style={styles.container}>
        <Text style={styles.Title}>Password Visibility Toggle App</Text>
        <TextInput secureTextEntry={ isHide ? true : false } style={styles.password} />
        <Button onPress={ passwordHideHandler }  title={ isHide ? "Show Password" : 'Hide Password' } />
      </View>
    </>
  )
}


export default App



const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black'
  },

  Title: {
    color: 'white',
    fontWeight: '700',
    fontSize: 20,
    marginBottom: 20
  },

  password: {
    width: '80%',
    borderWidth: 2,
    borderColor: 'gray',
    borderRadius: 5,
    marginBottom: 20,
    color: 'white'
  },


})