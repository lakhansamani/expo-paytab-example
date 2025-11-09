declare module '@paytabs/react-native-paytabs' {
  export class PaymentSDKBillingDetails {
    constructor(
      name: string,
      email: string,
      phone: string,
      addressLine: string,
      city: string,
      state: string,
      countryCode: string,
      zip: string,
    );
  }

  export class PaymentSDKShippingDetails {
    constructor(
      name: string,
      email: string,
      phone: string,
      addressLine: string,
      city: string,
      state: string,
      countryCode: string,
      zip: string,
    );
  }

  export class PaymentSDKConfiguration {
    profileID: string;
    serverKey: string;
    clientKey: string;
    cartID: string;
    currency: string;
    cartDescription: string;
    merchantCountryCode: string;
    merchantName: string;
    amount: number;
    screenTitle: string;
    billingDetails: PaymentSDKBillingDetails;
    shippingDetails?: PaymentSDKShippingDetails;
    forceShippingInfo?: boolean;
    showBillingInfo?: boolean;
    showShippingInfo?: boolean;
    expiryTime?: number;
    paymentNetworks?: PaymentSDKNetworks[];
    paymentMode?: string;
  }

  export class PaymentSDKTheme {
    backgroundColor?: string;
    primaryColor?: string;
  }

  export class PaymentSDKSavedCardInfo {
    constructor(maskedCard: string, brand: string);
  }

  export enum PaymentSDKNetworks {
    VISA = 'VISA',
    MASTERCARD = 'MASTERCARD',
  }

  export interface PaymentSDKResult {
    PaymentDetails?: unknown;
    Event?: string;
    [key: string]: unknown;
  }

  export type RNPaymentSDK = {
    startCardPayment(configuration: string): Promise<PaymentSDKResult>;
    startTokenizedCardPayment(
      configuration: string,
      token: string,
      transactionReference: string,
    ): Promise<PaymentSDKResult>;
    start3DSecureTokenizedCardPayment(
      configuration: string,
      savedCardInfo: string,
      token: string,
    ): Promise<PaymentSDKResult>;
    startPaymentWithSavedCards(
      configuration: string,
      showSaveCard?: boolean,
    ): Promise<PaymentSDKResult>;
    startApplePayPayment(configuration: string): Promise<PaymentSDKResult>;
    cancelPayment(): void;
    startSTCPayment?(configuration: string): Promise<PaymentSDKResult>;
  };

  export const RNPaymentSDKLibrary: RNPaymentSDK | null;
}
