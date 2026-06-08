import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
    Platform,
    StyleSheet,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import {
    moderateScale,
    moderateVerticalScale,
} from "react-native-size-matters";
import { COLORS } from "../../utils/colors";

// Components
import InputContainer from "../ui/InputContainer";
import TextComponent from "../ui/text/TextComponent";

export interface FormField {
  name: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  editable?: boolean;
  type?: "text" | "number" | "date";
  keyboardType?:
    | "default"
    | "number-pad"
    | "decimal-pad"
    | "numeric"
    | "email-address"
    | "phone-pad"
    | "url";
  multiline?: boolean;
  maxLength?: number;
}

interface FormComponentProps {
  title?: string;
  fields: FormField[];
  formData: Record<string, string>;
  onFieldChange: (field: string, value: string) => void;
  containerStyle?: ViewStyle;
  titleSize?: "small" | "large" | "medium";
  titleColor?: "white" | "grey" | "black" | "warning" | "danger" | "blue";
  isEditMode?: boolean;
}

const FormComponent = ({
  title,
  fields,
  formData,
  onFieldChange,
  containerStyle,
  titleSize = "large",
  titleColor = "black",
  isEditMode = false,
}: FormComponentProps) => {
  const [datePickerField, setDatePickerField] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const handleDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || new Date();
    setSelectedDate(currentDate);

    if (Platform.OS === "android") {
      setDatePickerField(null);
    }

    // Format the date as string (YYYY-MM-DD)
    const dateString = currentDate.toISOString().split("T")[0];
    if (datePickerField) {
      onFieldChange(datePickerField, dateString);
    }
  };

  const handleDateFieldPress = (fieldName: string) => {
    setDatePickerField(fieldName);
  };

  const getDateFieldValue = (fieldName: string) => {
    const value = formData[fieldName] || "";
    if (value) {
      return new Date(value);
    }
    return new Date();
  };

  return (
    <View style={[styles.section, containerStyle]}>
      {title && (
        <TextComponent size={titleSize} color={titleColor}>
          {title}
        </TextComponent>
      )}
      {fields.map((field) => (
        <View key={field.name}>
          {field.type === "date" ? (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleDateFieldPress(field.name)}
            >
              <InputContainer
                label={field.label}
                icon={field.icon}
                placeholder={field.placeholder}
                value={formData[field.name] || ""}
                onChangeText={() => {}} // Date is controlled by picker
                editable={false}
                pointerEvents="none"
                showDisabledStyling={isEditMode}
              />
            </TouchableOpacity>
          ) : (
            <InputContainer
              label={field.label}
              icon={field.icon}
              placeholder={field.placeholder}
              value={formData[field.name] || ""}
              onChangeText={(value) => {
                let validatedValue = value;
                if (field.keyboardType === "number-pad") {
                  validatedValue = value.replace(/[^0-9]/g, "");
                }
                onFieldChange(field.name, validatedValue);
              }}
              editable={field.editable !== false}
              keyboardType={field.keyboardType || "default"}
              multiline={field.multiline}
              numberOfLines={field.multiline ? 4 : 1}
              showDisabledStyling={isEditMode && field.editable === false}
              maxLength={field.maxLength}
            />
          )}
        </View>
      ))}

      {/* Date Time Picker Modal */}
      {datePickerField && (
        <DateTimePicker
          value={getDateFieldValue(datePickerField)}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleDateChange}
          minimumDate={new Date(1990, 0, 1)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(15),
    padding: moderateScale(20),
    marginBottom: moderateVerticalScale(20),
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
});

export default FormComponent;
