import { PaymentProviderFactory } from "./core/PaymentProviderFactory";
import { PaymentContext } from "./app/PaymentContext";

import { StripeFactory } from "./providers/stripe/StripeFactory";
import { PaypalFactory } from "./providers/paypal/PaypalFactory";
import { AppleFactory } from "./providers/apple/AppleFactory";

const providerName = process.argv[2];

let factory: PaymentProviderFactory;

switch (providerName) {
  case "stripe":
    factory = new StripeFactory();
    break;

  case "paypal":
    factory = new PaypalFactory();
    break;

  case "apple":
    factory = new AppleFactory();
    break;

  default:
    throw new Error("Unknown payment provider. Use: stripe, paypal, or apple");
}

const paymentContext = new PaymentContext(factory);

paymentContext.processPayment(100);