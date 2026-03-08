# Calculator Quality Suite

Scalable frontend skeleton for a calculator platform with multiple calculator modules.

## Project Structure

```text
src/
  app/
    App/
      App.tsx
      index.ts
    __test__/             # tests for app functionality
    providers/

  pages/
    home/ui/HomePage/
      HomePage.tsx
      HomePage.module.scss
      index.ts
    currency-exchange/ui/CurrencyExchangePage/
      CurrencyExchangePage.tsx
      CurrencyExchangePage.module.scss
      index.ts
    crypto-exchange/ui/CryptoExchangePage/
      CryptoExchangePage.tsx
      CryptoExchangePage.module.scss
      index.ts

  features/
    calculator/
      __test__/           # all tests for calculator functionality
      ui/
        Calculator/
        CalculatorDisplay/
        CalculatorKey/
        CalculatorKeypad/
      model/
      lib/
      hooks/
      config/
      types/
      index.ts

  shared/
    ui/
    hooks/
    lib/
    styles/

  styles/
    global.css

  test/
  main.tsx
```

## Conventions

- Component styles: only `*.module.scss`.
- Feature tests: in `__test__` folder at the same level as `ui`.
- Unit/UI tests for one functionality are grouped in its `__test__` folder.

## Routing

- `/` standard calculator
- `/currency` currency exchange calculator scaffold
- `/crypto` crypto exchange calculator scaffold
