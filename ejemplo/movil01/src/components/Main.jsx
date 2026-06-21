import React from 'react';
import { SafeAreaView } from 'react-native';
import Text from './Text';

const Main = () => {
  return (
    <SafeAreaView>
      <Text>Simple text</Text>

      <Text style={{ paddingBottom: 10 }}>
        Text with custom style
      </Text>

      <Text
        fontWeight="bold"
        fontSize="subheading"
      >
        Bold subheading
      </Text>

      <Text color="textSecondary">
        Text with secondary color
      </Text>
    </SafeAreaView>
  );
};

export default Main;