import {
  PaymentSDKBillingDetails,
  PaymentSDKConfiguration,
  PaymentSDKShippingDetails,
  PaymentSDKTheme,
  RNPaymentSDKLibrary,
} from '@paytabs/react-native-paytabs';
import React from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';

export default function App() {
  const handlePayment = () => {
    // Configure billing details
    let billingDetails = new PaymentSDKBillingDetails(
      'John Smith', // name
      'email@test.com', // email
      '+971501234567', // phone
      'Address line', // addressLine
      'Dubai', // city
      'Dubai', // state
      'ae', // countryCode (ISO alpha 2)
      '12345', // zip
    );

    // Configure shipping details (optional)
    let shippingDetails = new PaymentSDKShippingDetails(
      'John Smith',
      'email@test.com',
      '+971501234567',
      'Address line',
      'Dubai',
      'Dubai',
      'ae',
      '12345',
    );

    // Create payment configuration
    let configuration = new PaymentSDKConfiguration();
    configuration.profileID = 'PROFILE_ID';
    configuration.serverKey = 'SERVER_KEY';
    configuration.clientKey = 'CLIENT_KEY';
    configuration.cartID = '12345';
    configuration.currency = 'AED';
    configuration.cartDescription = 'Test Purchase';
    configuration.merchantCountryCode = 'ae';
    configuration.merchantName = 'Your Store Name';
    configuration.amount = 20;
    configuration.screenTitle = 'Pay with Card';
    configuration.paymentMode = 'test';

    // Attach billing and shipping details
    configuration.billingDetails = billingDetails;
    configuration.shippingDetails = shippingDetails;

    // Optional configurations
    configuration.showBillingInfo = true;
    configuration.showShippingInfo = true;
    configuration.forceShippingInfo = false;

    // Set timeout (in seconds, minimum 60)
    configuration.expiryTime = 120;

    // Optional: Customize theme
    let theme = new PaymentSDKTheme();
    theme.backgroundColor = '#FFFFFF';
    theme.primaryColor = '#2474bc';
    configuration.theme = theme;

    // Start card payment
    RNPaymentSDKLibrary.startCardPayment(JSON.stringify(configuration))
      .then((result) => {
        if (result['PaymentDetails'] != null) {
          // Payment successful - handle transaction details
          let paymentDetails = result['PaymentDetails'];
          console.log('Payment Details:', paymentDetails);

          Alert.alert(
            'Payment Successful',
            `Transaction Ref: ${paymentDetails.transactionReference}`,
          );
        } else if (result['Event'] == 'CancelPayment') {
          // User cancelled payment
          console.log('Payment Cancelled');
          Alert.alert('Payment Cancelled', 'You cancelled the payment');
        }
      })
      .catch((error) => {
        // Handle payment error
        console.log('Payment Error:', error);
        Alert.alert('Payment Error', error.message || 'An error occurred');
      });
  };

  return (
    <View style={styles.container}>
      <Button title='Pay with PayTabs' onPress={handlePayment} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
});
