import React, { useState } from 'react';
import Toast from './components/Toast';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, Text, View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { Header } from './components/Header';
import { Tabs } from './components/Tabs';
import { InputModal } from './components/InputModal';
import { ToBuyList } from './components/ToBuyList';
import { PriceModal } from './components/PriceModal';
import { Ionicons } from '@expo/vector-icons';
import { ToPayList, ToPayListItem } from './components/ToPayList';
import { TotalSummary } from './components/TotalSummary';
import { DeleteModal } from './components/DeleteModal';
import { BudgetModal } from './components/BudgetModal';


export default function App() {
  const [activeTab, setActiveTab] = useState<'buy' | 'pay'>('buy');
  const [modalVisible, setModalVisible] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [toBuyItems, setToBuyItems] = useState<string[]>([]);
  const [priceModalVisible, setPriceModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [toPayItems, setToPayItems] = useState<ToPayListItem[]>([]);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'buy' | 'pay'; name: string } | null>(null);
  const [budgetModalVisible, setBudgetModalVisible] = useState(false);
  const [budget, setBudget] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const handleAddItem = (value: string) => {
    if (value.trim()) {
      setToBuyItems([...toBuyItems, value.trim()]);
    }
    setModalVisible(false);
    setInputValue('');
  };

  const handleClearList = () => {
    setToBuyItems([]);
  };

  const handleItemPress = (item: string) => {
    setSelectedItem(item);
    setPriceModalVisible(true);
    setPrice('');
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (selectedItem && price && quantity) {
      setToPayItems([
        ...toPayItems,
        {
          name: selectedItem,
          price: Number(price),
          quantity,
        },
      ]);
      // Remove from toBuyItems
      setToBuyItems(toBuyItems.filter(i => i !== selectedItem));
      setToastVisible(true);
    }
    setPriceModalVisible(false);
    setSelectedItem(null);
    setPrice('');
    setQuantity(1);
  };

  const handleClearPayList = () => {
    setToPayItems([]);
  };

  const handleEditPayItem = (item: ToPayListItem) => {
    setSelectedItem(item.name);
    setPrice(String(item.price));
    setQuantity(item.quantity);
    setPriceModalVisible(true);
  };

  const handleItemLongPress = (item: string) => {
    setDeleteTarget({ type: 'buy', name: item });
    setDeleteModalVisible(true);
  };

  const handlePayItemLongPress = (item: ToPayListItem) => {
    setDeleteTarget({ type: 'pay', name: item.name });
    setDeleteModalVisible(true);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      if (deleteTarget.type === 'buy') {
        setToBuyItems(toBuyItems.filter(i => i !== deleteTarget.name));
      } else {
        setToPayItems(toPayItems.filter(i => i.name !== deleteTarget.name));
      }
    }
    setDeleteModalVisible(false);
    setDeleteTarget(null);
  };

  const handleSetBudget = () => {
    // TODO: Save budget logic
    setBudgetModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Toast visible={toastVisible} message="Item added to cart!" onHide={() => setToastVisible(false)} />
      <Header onSettingsPress={() => setBudgetModalVisible(true)} />
      <View style={styles.underline} />
      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === 'buy' ? (
        toBuyItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Start adding an item to your list</Text>
          </View>
        ) : (
          <ToBuyList
            items={toBuyItems}
            onClear={handleClearList}
            onItemPress={handleItemPress}
            onItemLongPress={handleItemLongPress}
          />
        )
      ) : (
        toPayItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No items to pay</Text>
          </View>
        ) : (
          <>
            <ToPayList
              items={toPayItems}
              onClear={handleClearPayList}
              onEdit={handleEditPayItem}
              onItemLongPress={handlePayItemLongPress}
            />
            <TotalSummary
              total={toPayItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
              count={toPayItems.length}
              budget={Number(budget)}
            />
          </>
        )
      )}
      {activeTab === 'buy' && (
        <TouchableOpacity style={[styles.fab, { bottom: 75 }]} onPress={() => setModalVisible(true)}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      )}
      <InputModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={handleAddItem}
        value={inputValue}
        onChangeText={setInputValue}
      />
      <PriceModal
        visible={priceModalVisible}
        onClose={() => setPriceModalVisible(false)}
        itemName={selectedItem || ''}
        price={price}
        onPriceChange={setPrice}
        quantity={quantity}
        onIncrease={() => setQuantity(q => q + 1)}
        onDecrease={() => setQuantity(q => Math.max(1, q - 1))}
        onAddToCart={handleAddToCart}
        buttonLabel={activeTab === 'pay' ? 'Update' : 'Add to cart'}
      />
      <DeleteModal
        visible={deleteModalVisible}
        itemName={deleteTarget?.name || ''}
        onCancel={() => { setDeleteModalVisible(false); setDeleteTarget(null); }}
        onDelete={handleDelete}
      />
      <BudgetModal
        visible={budgetModalVisible}
        value={budget}
        onChangeText={setBudget}
        onClose={() => setBudgetModalVisible(false)}
        onSetBudget={handleSetBudget}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
