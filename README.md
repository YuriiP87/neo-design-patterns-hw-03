# neo-design-patterns-hw-03

## Description

This project demonstrates a simulated payment system architecture using the
Factory Method and Abstract Factory design patterns.

The application supports three payment providers:

- Stripe
- PayPal
- Apple Pay

Each provider implements the same payment flow:

```text
authorize → capture → refund
```

The implementation does not use real payment SDKs or APIs. All provider
operations are simulated using `console.log`.

---

## Project Structure

```text
src/
  core/
    PaymentProvider.ts
    PaymentProviderFactory.ts

  providers/
    stripe/
      StripePaymentProvider.ts
      StripeFactory.ts

    paypal/
      PaypalPaymentProvider.ts
      PaypalFactory.ts

    apple/
      ApplePaymentProvider.ts
      AppleFactory.ts

  app/
    PaymentContext.ts

  main.ts
```

---

## Design Patterns

### Factory Method

Each factory is responsible for creating a specific payment provider instance:

- `StripeFactory` → `StripePaymentProvider`
- `PaypalFactory` → `PaypalPaymentProvider`
- `AppleFactory` → `ApplePaymentProvider`

### Abstract Factory

`PaymentProviderFactory` provides a common abstraction for all factories.

`PaymentContext` works only with interfaces and does not depend on concrete
provider implementations.

---

## Installation

Install project dependencies:

```bash
npm install
```

---

## Run Project

### Stripe

```bash
npx ts-node src/main.ts stripe
```

### PayPal

```bash
npx ts-node src/main.ts paypal
```

### Apple Pay

```bash
npx ts-node src/main.ts apple
```

---

## Example Output

### Stripe

```bash
[Stripe] Authorizing $100
[Stripe] Capturing transaction abc123
[Stripe] Refunding transaction abc123
```

### PayPal

```bash
[PayPal] Authorizing $100
[PayPal] Capturing transaction xyz789
[PayPal] Refunding transaction xyz789
```

### Apple Pay

```bash
[ApplePay] Authorizing $100
[ApplePay] Capturing transaction qwe456
[ApplePay] Refunding transaction qwe456
```
