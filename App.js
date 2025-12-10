import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';



const App = () => {

  const  [displayValue, setDisplayValue] = useState("");
  const calculateValue = () =>{
    const d = eval(displayValue);
    setDisplayValue(d.toString());
  }
  return(
    <View style={styles.wrapper}>
      <Text style={styles.heading}> Calculator </Text>
      <TextInput value={displayValue} style={styles.display} />
      <View style={styles.btnWrapper}>
        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '7')}} style={styles.btn}>
          <Text style={styles.btnText}>7</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '8')}} style={styles.btn}>
          <Text style={styles.btnText}>8</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '9')}} style={styles.btn}>
          <Text style={styles.btnText}>9</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '+')}} style={styles.btn}>
          <Text>+</Text>
        </TouchableOpacity>

        
      </View>

      <View style={styles.btnWrapper}>
        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '4')}} style={styles.btn}>
          <Text style={styles.btnText}>4</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '5')}} style={styles.btn}>
          <Text style={styles.btnText}>5</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '6')}} style={styles.btn}>
          <Text style={styles.btnText}>6</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '-')}} style={styles.btn}>
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>

        
      </View>

      
      <View style={styles.btnWrapper}>
        <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '1')}} style={styles.btn}>
          <Text style={styles.btnText}>1</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '2')}} style={styles.btn}>
          <Text style={styles.btnText}>2</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '3')}} style={styles.btn}>
          <Text style={styles.btnText}>3</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '*')}} style={styles.btn}>
          <Text style={styles.btnText}>*</Text>
        </TouchableOpacity>

        
      </View>
      
      
      <View style={styles.btnWrapper}>
        <TouchableOpacity onPress={()=>{setDisplayValue("")}} style={styles.btn}>
          <Text style={styles.btnText}>C</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '0')}} style={styles.btn}>
          <Text style={styles.btnText}>0</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '.')}} style={styles.btn}>
          <Text style={styles.btnText}>.</Text>
        </TouchableOpacity>

            <TouchableOpacity onPress={()=>{setDisplayValue(displayValue + '/')}} style={styles.btn}>
          <Text style={styles.btnText}>/</Text>
        </TouchableOpacity>

        
      </View>

      <View style={styles.btnWrapper}>
        <TouchableOpacity onPress={calculateValue} style={[styles.btn, {width:'100%',backgroundColor:'red'}]}>
          <Text style={[styles.btnText,{color:'white'}]}>=</Text>
        </TouchableOpacity>

        

        
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper:{
    flex:1,
    padding:10,
    backgroundColor:'#eee',
    justifyContent:'center'
    

  },
  display:{
    width:'100%',
    backgroundColor:'white',
    height:100,
    borderRadius:10,
    textAlign:'right',
    fontSize:25,
    padding:20,
    marginTop:50,
    
    
  },
  btn:{
    height:80,
    width:80,
    backgroundColor:'white',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:10,

  },
  btnWrapper:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginTop:10,
  },
  btnText:{
    fontSize:18,
  },
  heading:{
    fontSize:30,
    alignSelf:'center',
    marginTop:50,
    color:'red',
  }
})
export default App;