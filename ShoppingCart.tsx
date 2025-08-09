// App.tsx

import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const initialCart = [
  {
    id: 'chair',
    name: 'Cotton armchair',
    subtitle: 'Chair',
    price: 259.99,
    qty: 1,
    img: 'https://img.icons8.com/color/96/000000/armchair.png'
  },
  {
    id: 'lamp',
    name: 'Yellow table lamp',
    subtitle: 'Accessories',
    price: 32.99,
    qty: 1,
    img: 'https://img.icons8.com/color/96/000000/lamp.png'
  },
  {
    id: 'plant',
    name: 'Plant',
    subtitle: 'Garden',
    price: 21.00,
    qty: 1,
    img: 'https://img.icons8.com/color/96/000000/plant-under-sun.png'
  }
];

export default function App() {
  const [cart, setCart] = useState(initialCart);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2);

  const onQtyChange = (idx: number, diff: number) => {
    setCart(list =>
      list.map((item, i) =>
        i === idx
          ? { ...item, qty: Math.max(1, item.qty + diff) }
          : item
      )
    );
  };

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Text style={styles.arrow}>{'←'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shopping cart</Text>
      </View>

      {/* ITEMS */}
      <ScrollView contentContainerStyle={{paddingBottom:16}}>
        {cart.map((item, idx) =>
          <View key={item.id} style={styles.itemRow}>
            <Image
              source={{uri: item.img}}
              style={styles.itemImg}
              resizeMode="contain"
            />
            <View style={{flex:1, marginLeft:7}}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
              <Text style={styles.itemQty}>
                {item.qty} X ${item.price.toFixed(2)}
              </Text>
            </View>
            <View style={styles.qtyBtns}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => onQtyChange(idx, 1)}
              >
                <Text style={styles.qtySign}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => onQtyChange(idx, -1)}
              >
                <Text style={styles.qtySign}>-</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Summary */}
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Shipping</Text>
        <Text style={styles.summaryValue}>Free</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Subtotal</Text>
        <Text style={styles.summaryBold}>${subtotal}</Text>
      </View>

      {/* Pay Now Button */}
      <TouchableOpacity style={styles.payBtn}>
        <Text style={styles.payText}>Pay now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#ece8e3',
    paddingTop: 40,
    paddingHorizontal: 0,
    borderRadius: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 2,
    marginBottom: 18,
  },
  backBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  arrow: { fontSize: 26, color: '#35424a' },
  headerTitle: { fontSize: 20, fontWeight: '600', marginLeft: 6 },

  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 18,
    marginBottom: 12,
    padding: 10,
    elevation:2,
  },
  itemImg: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#f6f6f6',
  },
  itemName: { fontSize:16, fontWeight:'600', color:'#303834', marginBottom:1 },
  itemSubtitle: { color:'#b2aca7', fontSize:15, marginBottom:3 },
  itemQty: { fontSize:15, color:'#72706b' },
  qtyBtns: {
    flexDirection: 'column', alignItems:'center', marginLeft: 9,
  },
  qtyBtn: {
    width:38, height:38, borderRadius:19,
    backgroundColor:'#ececec',
    justifyContent:'center', alignItems:'center',
    marginVertical:3,
  },
  qtySign: { fontSize:25, color:'#757575' },

  summaryRow: {
    flexDirection:'row', justifyContent:'space-between',
    marginHorizontal:22, marginVertical:3,
  },
  summaryLabel: { fontSize:15, color:'#72706b', fontWeight:'500' },
  summaryValue: { fontSize:15, color:'#343838' },
  summaryBold: { fontSize:17, fontWeight:'bold', color:'#222' },

  payBtn: {
    backgroundColor:'#191916',
    marginHorizontal:22,
    marginTop:22,
    borderRadius:24,
    alignItems:'center',
    justifyContent:'center',
    height:54,
    marginBottom:23,
  },
  payText: { color:'#fff', fontSize:19, fontWeight:'600' },
});
