import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { CheckBox } from "react-native-elements"; // For multi-select checkboxes
import Animated, {
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

  Easing,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const Dropdown = ({
  items,
  onSelect,
  customStyles = {},
  placeholder = "Select an item",
  multiSelect = false,
  loading = false,
  searchEnabled = true,
  showEmptyState = false,
  emptyStateText = "No items available",
  disableDropdown = false,
  selectedItems = [],
  onClearSelection,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const dropdownHeight = useSharedValue(0);

  // Trigger animation when dropdown is opened or closed
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    dropdownHeight.value = withTiming(isOpen ? 0 : 250, {
      duration: 300,
      easing: Easing.ease,
    });
  };

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (item) => {
    if (multiSelect) {
      if (selectedItems.includes(item.value)) {
        onSelect(selectedItems.filter((i) => i !== item.value));
      } else {
        onSelect([...selectedItems, item.value]);
      }
    } else {
      onSelect(item.value);
      setIsOpen(false);
    }
  };

  const renderDefaultItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleSelect(item)}
      style={[styles.item, customStyles.item]}
    >
      {multiSelect && (
        <CheckBox
          checked={selectedItems.includes(item.value)}
          onPress={() => handleSelect(item)}
          containerStyle={styles.checkboxContainer}
        />
      )}
      <Text style={[styles.itemText, customStyles.itemText]}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, customStyles.container]}>
      <TouchableOpacity
        onPress={toggleDropdown}
        style={[styles.button, customStyles.button]}
        disabled={disableDropdown}
      >
        <Text style={[styles.buttonText, customStyles.buttonText]}>
          {placeholder}
        </Text>
      </TouchableOpacity>

      {isOpen && !loading && (
        <Animated.View
          style={[
            styles.dropdown,
            { height: dropdownHeight.value },
            customStyles.dropdown,
          ]}
        >
          {searchEnabled && (
            <TextInput
              placeholder="Search..."
              value={searchTerm}
              onChangeText={setSearchTerm}
              style={[styles.input, customStyles.input]}
            />
          )}

          {filteredItems.length === 0 ? (
            <Text style={[styles.emptyState, customStyles.emptyState]}>
              {emptyStateText}
            </Text>
          ) : (
            <FlatList
              data={filteredItems}
              renderItem={renderDefaultItem}
              keyExtractor={(item, index) => index.toString()}
              style={[styles.list, customStyles.list]}
            />
          )}
        </Animated.View>
      )}

      {loading && <ActivityIndicator size="small" color="#0000ff" />}

      {multiSelect && selectedItems.length > 0 && (
        <View
          style={[
            styles.selectedItemsContainer,
            customStyles.selectedItemsContainer,
          ]}
        >
          <Text
            style={[styles.selectedItemsText, customStyles.selectedItemsText]}
          >
            Selected: {selectedItems.join(", ")}
          </Text>
          <TouchableOpacity
            onPress={onClearSelection}
            style={[styles.clearButton, customStyles.clearButton]}
          >
            <Text
              style={[styles.clearButtonText, customStyles.clearButtonText]}
            >
              Clear
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
  },
  button: {
    padding: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 16,
  },
  dropdown: {
    marginTop: 5,
    borderWidth: 1,
    borderRadius: 5,
    padding: 5,
    backgroundColor: "white",
    overflow: "hidden",
  },
  input: {
    padding: 5,
    borderBottomWidth: 1,
    marginBottom: 10,
  },
  item: {
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  itemText: {
    fontSize: 16,
  },
  emptyState: {
    padding: 10,
    textAlign: "center",
    color: "#888",
  },
  list: {
    maxHeight: 200,
    overflow: "scroll",
  },
  checkboxContainer: {
    marginRight: 10,
  },
  selectedItemsContainer: {
    marginTop: 10,
  },
  selectedItemsText: {
    fontSize: 14,
    marginBottom: 5,
  },
  clearButton: {
    backgroundColor: "#ff6347",
    padding: 5,
    borderRadius: 3,
  },
  clearButtonText: {
    color: "white",
    fontSize: 14,
  },
});

export default Dropdown;
